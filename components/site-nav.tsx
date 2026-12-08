'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { href as localHref, type Lang } from '@/lib/i18n'

export type NavItem = { path: string; label: string }

export function SiteNav({ lang, items, label }: { lang: Lang; items: NavItem[]; label: string }) {
  const pathname = usePathname() || '/'
  const current = pathname.replace(/^\/en(?=\/|$)/, '') || '/'
  return (
    <nav aria-label={label} className="flex flex-wrap gap-x-5 gap-y-1">
      {items.map((item) => {
        const active = current.startsWith(item.path)
        return (
          <Link
            key={item.path}
            href={localHref(lang, item.path)}
            aria-current={active ? 'page' : undefined}
            className={`transition-colors hover:text-fg ${active ? 'text-fg' : 'text-muted'}`}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
