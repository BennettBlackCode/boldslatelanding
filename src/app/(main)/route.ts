import { servePage } from '@/lib/site'

export const dynamic = 'force-static'

export function GET() {
  return servePage('/')
}
