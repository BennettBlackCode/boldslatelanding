import pages from '@/generated/site.json'

export const paths = Object.keys(pages)

// These documents already contain their full head, body and interactive
// scripts. Serve them statically without adding a second client runtime.
export function servePage(path: string) {
  if (!Object.hasOwn(pages, path)) return new Response('Page not found', { status: 404 })
  return new Response(pages[path as keyof typeof pages], {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  })
}
