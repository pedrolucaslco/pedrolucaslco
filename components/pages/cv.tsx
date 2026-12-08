import { enter } from '@/lib/enter'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { fmt, formatPeriod, formatYearMonth, loc } from '@/lib/content/format'
import {
  getCompanies,
  getEducation,
  getProfile,
  getProject,
  getResume,
  getResumes,
  getSkills,
  publishedBullets,
} from '@/lib/content/load'
import { dict, href, type Lang } from '@/lib/i18n'
import { pageMeta } from '@/lib/meta'
import { PrintButton } from '../print-button'

export const cvIndexMetadata = (lang: Lang) =>
  pageMeta({ lang, path: '/cv/', title: dict[lang].cv.title, description: dict[lang].cv.description })

export const cvParams = () => getResumes().map((r) => ({ variant: r.id }))

export async function cvMetadata(lang: Lang, params: Promise<{ variant: string }>) {
  const { variant } = await params
  const r = getResume(variant)
  if (!r) return {}
  return pageMeta({
    lang,
    path: `/cv/${variant}/`,
    title: `${dict[lang].cv.title} — ${loc(r.label, lang)}`,
    description: dict[lang].cv.description,
  })
}

export function CvIndexPage({ lang }: { lang: Lang }) {
  const d = dict[lang].cv
  return (
    <>
      <header {...enter(2)}>
        <h1 className="text-[17px]">{d.title}</h1>
        <p className="mt-2 text-muted">{d.intro}</p>
      </header>
      <ul className="mt-8 lg:grid lg:grid-cols-2 lg:gap-x-5" {...enter(3)}>
        {getResumes().map((r) => (
          <li key={r.id} className="border-t border-line first:border-t-0 lg:first:border-t">
            <Link href={href(lang, `/cv/${r.id}/`)} className="group flex items-baseline justify-between gap-6 py-3">
              <span>
                <span className="text-fg group-hover:underline group-hover:decoration-line group-hover:underline-offset-4">{loc(r.label, lang)}</span>
                <span className="block text-[14px] text-muted">{loc(r.headline, lang)}</span>
              </span>
              <span className="shrink-0 text-[13px] text-muted">{d.open} →</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}

export async function CvPage({ lang, params }: { lang: Lang; params: Promise<{ variant: string }> }) {
  const { variant } = await params
  const resume = getResume(variant)
  if (!resume) notFound()
  const d = dict[lang].cv
  const profile = getProfile()
  const roleIndex = new Map(getCompanies().flatMap((c) => c.roles.map((r) => [r.id, { company: c, role: r }] as const)))
  const skills = getSkills()
  const education = getEducation()
  const projects = resume.projects.map((s) => getProject(s)).filter((p) => !!p)

  const contact = [
    profile.email,
    ...profile.links.filter((l) => ['linkedin', 'github'].includes(l.id)).map((l) => l.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')),
    loc(profile.location, lang),
  ]

  const h = 'mb-2 text-[12px] font-medium uppercase tracking-[0.08em] text-muted'

  return (
    <article {...enter(2)}>
      <p className="no-print mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-[13px]">
        <Link href={href(lang, '/cv/')} className="text-muted transition-colors hover:text-fg">
          ← {d.back}
        </Link>
        <PrintButton label={d.print} />
      </p>
      <p className="no-print -mt-4 mb-8 text-[13px] text-muted">{d.printHint}</p>

      <header>
        <h1 className="text-[22px] leading-tight">{profile.name}</h1>
        <p className="mt-1 text-fg">{loc(resume.headline, lang)}</p>
        <p className="mt-1 text-[13px] text-muted">{contact.join(' · ')}</p>
      </header>

      <section className="cv-section mt-7 lg:grid lg:grid-cols-4 lg:gap-x-5">
        <h2 className={h}>{d.summary}</h2>
        <div className="lg:col-span-3">
        {loc(resume.summary, lang).map((t, i) => (
          <p key={i}>{fmt(t, profile.facts, lang)}</p>
        ))}
        </div>
      </section>

      <section className="mt-7 lg:grid lg:grid-cols-4 lg:gap-x-5">
        <h2 className={h}>{d.experience}</h2>
        <div className="lg:col-span-3">
        <div className="space-y-4">
          {resume.roles.map(({ id, maxBullets }) => {
            const entry = roleIndex.get(id)
            if (!entry) return null
            const { company, role } = entry
            const bullets = publishedBullets(role.bullets)
              .filter((b) => b.tags.some((t) => resume.tags.includes(t)))
              .slice(0, maxBullets)
            return (
              <div key={id} className="cv-role">
                <div className="flex items-baseline justify-between gap-4">
                  <p>
                    <span className="font-medium text-fg">{loc(role.title, lang)}</span>
                    <span className="text-text">, {company.name}</span>
                  </p>
                  <span className="shrink-0 text-[13px] tabular-nums text-muted">{formatPeriod(role.start, role.end, lang)}</span>
                </div>
                {bullets.length > 0 && (
                  <ul className="dash-list mt-1">
                    {bullets.map((b, i) => (
                      <li key={i}>{loc(b.text, lang)}</li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
        </div>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="cv-section mt-7 lg:grid lg:grid-cols-4 lg:gap-x-5">
          <h2 className={h}>{d.projects}</h2>
        <div className="lg:col-span-3">
          <ul className="dash-list">
            {projects.map((p) => (
              <li key={p.slug}>
                <span className="text-fg">{loc(p.title, lang)}</span>
                {p.summary && `: ${loc(p.summary, lang).replace(/\.$/, '')}`}
                {p.stack.length > 0 && <span className="text-muted"> ({p.stack.join(', ')})</span>}
              </li>
            ))}
          </ul>
          </div>
      </section>
      )}

      <section className="cv-section mt-7 lg:grid lg:grid-cols-4 lg:gap-x-5">
        <h2 className={h}>{d.skills}</h2>
        <div className="lg:col-span-3">
        <dl className="space-y-0.5">
          {resume.skillGroups.map((id) => {
            const g = skills.groups.find((x) => x.id === id)!
            return (
              <div key={id} className="grid grid-cols-[6.5rem_1fr] gap-x-3">
                <dt className="text-muted">{loc(g.label, lang)}</dt>
                <dd>{g.items.join(', ')}</dd>
              </div>
            )
          })}
        </dl>
        </div>
      </section>

      <section className="cv-section mt-7 lg:grid lg:grid-cols-4 lg:gap-x-5">
        <h2 className={h}>{d.education}</h2>
        <div className="lg:col-span-3">
        <ul className="space-y-1">
          {education.degrees.map((e) => (
            <li key={e.school} className="flex items-baseline justify-between gap-4">
              <span>
                <span className="text-fg">{loc(e.title, lang)}</span>, {e.school}
              </span>
              <span className="shrink-0 text-[13px] tabular-nums text-muted">
                {formatYearMonth(e.start, lang).split(' ')[1]} – {e.end ? formatYearMonth(e.end, lang).split(' ')[1] : ''}
              </span>
            </li>
          ))}
        </ul>
        </div>
      </section>

      <section className="cv-section mt-7 lg:grid lg:grid-cols-4 lg:gap-x-5">
        <h2 className={h}>{d.languages}</h2>
        <div className="lg:col-span-3">
        <p>{education.languages.map((l) => `${loc(l.name, lang)} (${loc(l.level, lang)})`).join(' · ')}</p>
        </div>
      </section>
    </article>
  )
}
