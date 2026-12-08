import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import { Caveat } from 'next/font/google'
import { getProfile } from '@/lib/content/load'
import { dict, htmlLang, type Lang } from '@/lib/i18n'
import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'

// Handwriting face for the aside on the home page; self-hosted at build time.
const caveat = Caveat({ subsets: ['latin'], variable: '--font-caveat' })

// Runs before paint so the saved/system theme applies without a flash.
const THEME_SCRIPT = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`

export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const profile = getProfile()
  return (
    <html lang={htmlLang(lang)} className={`${GeistSans.variable} ${GeistMono.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="skip-link no-print">
          {dict[lang].skip}
        </a>
        <div className="mx-auto w-full max-w-[71rem] px-6 py-12 sm:py-20 print:max-w-none print:p-0">
          <SiteHeader lang={lang} name={profile.name} />
          <main id="main">{children}</main>
          <SiteFooter lang={lang} profile={profile} />
        </div>
      </body>
    </html>
  )
}
