import { paths, servePage } from '@/lib/site'

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return paths.filter(path => path !== '/').map(path => ({ slug: path.slice(1).split('/') }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params
  return servePage('/' + slug.join('/'))
}
