import type { Metadata } from 'next'
import { SITE_NAME, SITE_URL } from './site.ts'
import { href, type Lang } from './i18n.ts'

/** `path` is the Portuguese path, starting and ending with "/", e.g. "/work/feira/". */
export function pageMeta(opts: { lang: Lang; path: string; title: string; description: string; absolute?: boolean }): Metadata {
  const { lang, path, title, description, absolute } = opts
  const pt = `${SITE_URL}${href('pt', path)}`
  const en = `${SITE_URL}${href('en', path)}`
  const url = lang === 'pt' ? pt : en
  const fullTitle = absolute ? title : `${title} — ${SITE_NAME}`
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: { 'pt-BR': pt, en, 'x-default': pt } },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url,
      locale: lang === 'pt' ? 'pt_BR' : 'en_US',
    },
    twitter: { card: 'summary', title: fullTitle, description },
  }
}
