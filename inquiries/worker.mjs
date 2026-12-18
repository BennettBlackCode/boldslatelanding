// This Worker has a send_email binding restricted to these two addresses.
// Only the server can call it. Visitors cannot specify an envelope or HTML.
export const sender = 'web@inquiries.boldslate.com'
export const recipient = 'contact@boldslate.com'

const worker = {
  async fetch(request, env) {
    if (!env.INQUIRY_DELIVERY_TOKEN ||
        request.headers.get('authorization') !== 'Bearer ' + env.INQUIRY_DELIVERY_TOKEN) {
      return new Response(null, { status: 403 })
    }
    if (request.method !== 'POST' || new URL(request.url).pathname !== '/deliver') {
      return new Response(null, { status: 404 })
    }
    const data = await request.json().catch(() => null)
    if (typeof data?.subject !== 'string' || data.subject.length > 200 || /[\r\n]/.test(data.subject) ||
        typeof data.replyTo !== 'string' || data.replyTo.length > 200 || /[\s,;<>]/.test(data.replyTo) ||
        typeof data.text !== 'string' || !data.text || data.text.length > 4000) {
      return new Response(null, { status: 400 })
    }
    try {
      const result = await env.EMAIL.send({
        from: { name: 'Bold Slate', email: sender },
        to: recipient,
        replyTo: data.replyTo,
        subject: data.subject,
        text: data.text,
      })
      if (!result?.messageId) throw new Error('Email not accepted')
      return new Response(null, { status: 204 })
    } catch {
      return new Response(null, { status: 502 })
    }
  },
}

export default worker
