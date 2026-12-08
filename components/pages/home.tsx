import { enter } from '@/lib/enter'
import Link from 'next/link'
import { fmt, formatYearMonth, loc } from '@/lib/content/format'
import { getCompanies, getProfile, getProjects, getStudio } from '@/lib/content/load'
import { dict, href, type Lang } from '@/lib/i18n'
import { pageMeta } from '@/lib/meta'
import { assetUrl, SHOW_CV, SITE_URL } from '@/lib/site'
import { toWorkItem } from '@/lib/work'
import { Arrow } from '../arrow'
import { RichText } from '../rich-text'
import { Section } from '../section'
import { HandNote } from '../hand-note'
import { ProjectGallery } from '../project-gallery'

export function homeMetadata(lang: Lang) {
  const p = getProfile()
  return pageMeta({ lang, path: '/', title: `${p.name} — ${p.headline[lang]}`, description: p.description[lang], absolute: true })
}

export function HomePage({ lang }: { lang: Lang }) {
  const d = dict[lang]
  const profile = getProfile()
  const companies = getCompanies()
  const studio = getStudio()
  // Featured first, then the rest; two rows of four.
  const gallery = getProjects()
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 8)
  const quick = profile.links.filter((l) => ['email', 'linkedin', 'github'].includes(l.id))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.headline[lang],
    url: SITE_URL,
    ...(profile.photo && { image: `${SITE_URL}/${profile.photo.file}` }),
    sameAs: profile.links.filter((l) => ['github', 'linkedin', 'instagram'].includes(l.id)).map((l) => l.url),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div {...enter(2)}>
        <div className="flex items-center gap-3">
          {profile.photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={assetUrl(`/${profile.photo.file}`)}
              alt={loc(profile.photo.alt, lang)}
              width={80}
              height={80}
              className="size-20 shrink-0 rounded-full border border-line object-cover"
            />
          )}
          {profile.note && <HandNote text={loc(profile.note, lang)} />}
        </div>
        <h1 className="mt-6 text-[28px] leading-[1.2] sm:text-[34px] lg:text-[44px]">{profile.headline[lang]}</h1>
        <p className="mt-2 text-muted">
          <RichText text={loc(profile.role, lang)} />
        </p>
      </div>

      <div className="mt-8 grid gap-4 lg:mt-12 lg:grid-cols-3 lg:gap-10" {...enter(3)}>
        {loc(profile.bio, lang).map((paragraph, i) => (
          <p key={i}>{fmt(paragraph, profile.facts, lang)}</p>
        ))}
      </div>

      <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1">
        {quick.map((l, i) => (
          <li key={l.id} {...enter(4 + i * 0.3)}>
            <a href={l.url} className="link" {...(l.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              {l.label}
              <Arrow />
            </a>
          </li>
        ))}
        {SHOW_CV && (
          <li {...enter(4 + quick.length * 0.3)}>
            <Link href={href(lang, '/cv/')} className="link">
              {d.nav.cv}
            </Link>
          </li>
        )}
      </ul>

      <Section title={d.nav.work} step={6}>
        <ProjectGallery items={gallery.map((p) => toWorkItem(p, lang))} />
        <p className="mt-6">
          <Link href={href(lang, '/work/')} className="link">
            {d.home.allWork}
          </Link>
        </p>
      </Section>

      <Section title={d.home.experience} step={7}>
        <ul className="grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {companies.map((c) => {
            const starts = c.roles.map((r) => r.start).sort()
            const ongoing = c.roles.some((r) => r.end === null)
            const lastEnd = c.roles.map((r) => r.end).filter((e): e is string => !!e).sort().at(-1)
            const from = formatYearMonth(starts[0], lang).split(' ')[1]
            const to = ongoing ? (lang === 'pt' ? 'o momento' : 'present') : formatYearMonth(lastEnd!, lang).split(' ')[1]
            return (
              <li key={c.id} className="border-t border-line pt-3">
                <span className="block text-fg">{c.name}</span>
                <span className="block text-[14px] text-muted">{c.roles.map((r) => loc(r.title, lang)).join(' · ')}</span>
                <span className="mt-2 block text-[13px] tabular-nums text-muted">
                  {from} – {to}
                </span>
              </li>
            )
          })}
        </ul>
        <p className="mt-4">
          <Link href={href(lang, '/experience/')} className="link">
            {d.home.fullExperience}
          </Link>
        </p>
      </Section>

      <Section title={d.home.studio} step={8}>
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-10">
          {loc(studio.about, lang).map((t, i) => (
            <p key={i}>
              <RichText text={t} />
            </p>
          ))}
        </div>
        <p className="mt-4">
          <Link href={href(lang, '/studio-seven/')} className="link">
            {d.home.studioCta}
          </Link>
        </p>
      </Section>
    </>
  )
}
