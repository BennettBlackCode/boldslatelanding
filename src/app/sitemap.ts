import type { MetadataRoute } from 'next'
import { paths } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map(path => ({ url: 'https://www.boldslate.com' + path }))
}
