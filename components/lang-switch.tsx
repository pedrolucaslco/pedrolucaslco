'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { Lang } from '@/lib/i18n'

/** Links to the same page in the other language. Portuguese is at the root, English under /en. */
export function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  const pathname = usePathname() || '/'
  const ptPath = pathname === '/en' ? '/' : pathname.replace(/^\/en(?=\/)/, '') || '/'
  const targets: { lang: Lang; text: string; href: string }[] = [
    { lang: 'pt', text: 'PT', href: ptPath },
    { lang: 'en', text: 'EN', href: ptPath === '/' ? '/en/' : `/en${ptPath}` },
  ]
  return (
    <div role="group" aria-label={label} className="flex items-center gap-1 text-[13px] tracking-wide">
      {targets.map((t, i) => (
        <span key={t.lang} className="flex items-center gap-1">
          {i > 0 && <span aria-hidden="true" className="text-line">/</span>}
          {t.lang === lang ? (
            <span aria-current="true" className="text-fg">{t.text}</span>
          ) : (
            <Link href={t.href} hrefLang={t.lang === 'pt' ? 'pt-BR' : 'en'} lang={t.lang === 'pt' ? 'pt-BR' : 'en'} className="text-muted transition-colors hover:text-fg">
              {t.text}
            </Link>
          )}
        </span>
      ))}
    </div>
  )
}
