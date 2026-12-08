import { enter } from '@/lib/enter'
import Link from 'next/link'
import { dict, href, type Lang } from '@/lib/i18n'
import { SHOW_CV } from '@/lib/site'
import { LangSwitch } from './lang-switch'
import { SiteNav } from './site-nav'
import { ThemeToggle } from './theme-toggle'

export function SiteHeader({ lang, name }: { lang: Lang; name: string }) {
  const d = dict[lang]
  return (
    <header className="no-print mb-12 grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-3 sm:mb-16 lg:grid-cols-4">
      <div {...enter(0)}>
        <Link href={href(lang, '/')} className="font-medium text-fg">
          {name}
        </Link>
      </div>
      <div className="flex items-center gap-3 justify-self-end lg:col-start-4 lg:row-start-1" {...enter(0)}>
        <LangSwitch lang={lang} label={d.langLabel} />
        <ThemeToggle label={d.theme} />
      </div>
      <div className="col-span-2 lg:col-start-2 lg:row-start-1" {...enter(1)}>
        <SiteNav
          lang={lang}
          label={d.nav.label}
          items={[
            { path: '/work/', label: d.nav.work },
            { path: '/experience/', label: d.nav.experience },
            { path: '/studio-seven/', label: d.nav.studio },
            ...(SHOW_CV ? [{ path: '/cv/', label: d.nav.cv }] : []),
          ]}
        />
      </div>
    </header>
  )
}
