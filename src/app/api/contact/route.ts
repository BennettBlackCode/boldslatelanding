import { contact } from '../../../../design/pe/round4/contact.mjs'
import { recipient, sender } from '../../../../inquiries/worker.mjs'

export const dynamic = 'force-dynamic'

type Inquiry = { replyTo: string, subject: string, text: string }

async function handle(request: Request) {
  const { INQUIRY_DELIVERY_URL: url, INQUIRY_DELIVERY_TOKEN: token } = process.env
  return contact(request, {
    TURNSTILE_SITE_KEY: process.env.TURNSTILE_SITE_KEY,
    TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
    CONTACT_FROM: sender,
    CONTACT_TO: recipient,
    EMAIL: url && token && {
      async send({ replyTo, subject, text }: Inquiry) {
        const result = await fetch(url, {
          method: 'POST',
          headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
          body: JSON.stringify({ replyTo, subject, text }),
          redirect: 'error',
          signal: AbortSignal.timeout(7000),
        })
        if (result.status !== 204) throw new Error('Delivery failed')
      },
    },
  })
}

export { handle as GET, handle as POST }
