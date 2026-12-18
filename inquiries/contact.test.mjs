import test from 'node:test'
import assert from 'node:assert/strict'
import { GET, POST } from '../src/app/api/contact/route.ts'
import worker from './worker.mjs'

const origin = 'https://www.boldslate.com'
const endpoint = origin + '/api/contact'
const url = 'https://delivery.invalid/deliver'
const answers = {
  name: 'Test Visitor', email: 'visitor@example.invalid', role: 'Portfolio company',
  company: 'Example', workflow: 'Prepare reports', sector: 'Marketing agencies',
  topic: 'Marketing & reporting', token: 'fixture',
}
const pass = { success: true, hostname: 'www.boldslate.com', action: 'conversation' }
const post = (fields = {}, from = origin) => POST(new Request(endpoint, {
  method: 'POST',
  headers: { origin: from, 'content-type': 'application/json' },
  body: JSON.stringify({ ...answers, ...fields }),
}))

// Intercept both calls. No production credentials, Turnstile requests or email.
function setup(t, verdict = pass, rejectMail = false) {
  const sent = []
  Object.assign(process.env, {
    TURNSTILE_SITE_KEY: 'public-fixture', TURNSTILE_SECRET_KEY: 'secret-fixture',
    INQUIRY_DELIVERY_TOKEN: 'test-only', INQUIRY_DELIVERY_URL: url,
  })
  const env = {
    INQUIRY_DELIVERY_TOKEN: 'test-only',
    EMAIL: { send(message) {
      if (rejectMail) throw new Error('delivery unavailable')
      sent.push(message)
      return { messageId: 'fixture' }
    } },
  }
  t.mock.method(globalThis, 'fetch', async (target, options) => {
    if (target === 'https://challenges.cloudflare.com/turnstile/v0/siteverify') {
      assert.equal(options.body.get('secret'), 'secret-fixture')
      assert.equal(options.body.get('response'), 'fixture')
      return Response.json(verdict)
    }
    assert.equal(target, url)
    assert.equal(options.redirect, 'error')
    return worker.fetch(new Request(target, options), env)
  })
  return { sent, env }
}

test('only the public widget key is returned and missing delivery fails closed', async t => {
  setup(t)
  const config = await GET(new Request(endpoint))
  assert.deepEqual(await config.json(), { sitekey: 'public-fixture', preview: false })
  delete process.env.INQUIRY_DELIVERY_TOKEN
  assert.equal((await GET(new Request(endpoint))).status, 503)
})

test('one verified inquiry goes only to contact, with the visitor as Reply-To', async t => {
  const { sent } = setup(t)
  const result = await post({ to: 'wrong@example.invalid', cc: 'wrong@example.invalid', html: '<b>ignored</b>' })
  assert.deepEqual(await result.json(), { ok: true })
  assert.equal(sent.length, 1)
  const [mail] = sent
  assert.equal(mail.to, 'contact@boldslate.com')
  assert.equal(mail.from.email, 'web@inquiries.boldslate.com')
  assert.equal(mail.replyTo, answers.email)
  assert.equal(mail.subject, 'Bold Slate inquiry from Example')
  assert.equal(mail.cc, undefined)
  assert.equal(mail.html, undefined)
  for (const [key, value] of Object.entries(answers)) {
    if (key !== 'token') assert.ok(mail.text.includes(value))
  }
})

test('cross-origin, malformed, oversized and unverified requests are rejected', async t => {
  const { sent, env } = setup(t)
  assert.equal((await post({}, 'https://other.invalid')).status, 403)
  assert.equal((await post({ email: 'visitor@example.invalid\r\nCc: other@example.invalid' })).status, 400)
  assert.equal((await post({ workflow: 'x'.repeat(21000) })).status, 413)
  assert.equal((await post({ token: '' })).status, 403)
  assert.equal((await worker.fetch(new Request(url, { method: 'POST' }), env)).status, 403)
  assert.equal(sent.length, 0)
})

for (const change of [{ success: false }, { hostname: 'other.invalid' }, { action: 'other' }]) {
  test('rejects verification with ' + Object.keys(change)[0] + ' mismatch', async t => {
    const { sent } = setup(t, { ...pass, ...change })
    assert.equal((await post()).status, 403)
    assert.equal(sent.length, 0)
  })
}

test('delivery failure shows a direct contact option without confirming receipt', async t => {
  const { sent } = setup(t, pass, true)
  const result = await post()
  assert.equal(result.status, 502)
  assert.match((await result.json()).error, /contact@boldslate\.com/)
  assert.equal(sent.length, 0)
})
