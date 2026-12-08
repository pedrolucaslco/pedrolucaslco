import type { MetadataRoute } from 'next'
import { getProjects } from '@/lib/content/load'
import { href } from '@/lib/i18n'
import { SITE_URL } from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/work/',
    '/experience/',
    '/studio-seven/',
    ...getProjects().map((p) => `/work/${p.slug}/`),
  ]
  return paths.flatMap((path) => {
    const pt = `${SITE_URL}${href('pt', path)}`
    const en = `${SITE_URL}${href('en', path)}`
    const alternates = { languages: { 'pt-BR': pt, en } }
    return [
      { url: pt, alternates },
      { url: en, alternates },
    ]
  })
}
