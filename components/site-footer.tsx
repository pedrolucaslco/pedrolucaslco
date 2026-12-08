import { enter } from '@/lib/enter'
import { dict, type Lang } from '@/lib/i18n'
import type { Profile } from '@/lib/content/schema'

export function SiteFooter({ lang, profile }: { lang: Lang; profile: Profile }) {
  const year = new Date().getFullYear()
  return (
    <footer className="no-print mt-20 flex flex-col gap-4 border-t border-line pt-6 text-[13px] text-muted lg:flex-row lg:justify-between" {...enter(9)}>
      <ul className="flex flex-wrap gap-x-5 gap-y-1">
        {profile.links.map((l) => (
          <li key={l.id}>
            <a
              href={l.url}
              className="transition-colors hover:text-fg"
              {...(l.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <p>
        © {year} {profile.name}. {dict[lang].footer.rights}
      </p>
    </footer>
  )
}
