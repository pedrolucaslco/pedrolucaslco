import type { WorkItem } from '@/components/work-list'
import type { Project } from './content/load'
import { loc } from './content/format'
import { dict, href, type Lang } from './i18n'
import { assetUrl } from './site'

export function toWorkItem(p: Project, lang: Lang): WorkItem {
  return {
    slug: p.slug,
    icon: p.icon,
    href: href(lang, `/work/${p.slug}/`),
    title: loc(p.title, lang),
    year: p.year,
    type: p.type,
    typeLabel: dict[lang].types[p.type],
    cover: p.cover && assetUrl(`/_content/${p.slug}/${p.cover}`),
    coverFocus: p.coverFocus,
  }
}
