import { enter } from '@/lib/enter'
import { fmt, formatPeriod, formatYearMonth, loc } from '@/lib/content/format'
import { getCompanies, getEducation, getProfile, getSkills, publishedBullets } from '@/lib/content/load'
import { dict, type Lang } from '@/lib/i18n'
import { pageMeta } from '@/lib/meta'
import { Section } from '../section'

export const experienceMetadata = (lang: Lang) =>
  pageMeta({ lang, path: '/experience/', title: dict[lang].experience.title, description: dict[lang].experience.description })

export function ExperiencePage({ lang }: { lang: Lang }) {
  const d = dict[lang].experience
  const profile = getProfile()
  const companies = getCompanies()
  const education = getEducation()
  const skills = getSkills()

  return (
    <>
      <h1 className="text-[17px]" {...enter(2)}>
        {d.title}
      </h1>

      <div className="mt-10 space-y-12 lg:space-y-16">
        {companies.map((c, i) => (
          <section key={c.id} aria-labelledby={`c-${c.id}`} className="lg:grid lg:grid-cols-4 lg:items-start lg:gap-x-5" {...enter(3 + i)}>
            <div>
            <h2 id={`c-${c.id}`} className="text-[15px]">
              {c.url ? (
                <a href={c.url} className="link" target="_blank" rel="noopener noreferrer">
                  {c.name}
                </a>
              ) : (
                c.name
              )}
              {c.org && <span className="font-normal text-muted"> · {c.org}</span>}
            </h2>
            {(c.location || c.remote) && (
              <p className="text-[13px] text-muted">
                {[c.location, c.remote ? (lang === 'pt' ? 'Remoto' : 'Remote') : null].filter(Boolean).join(' · ')}
              </p>
            )}
            {c.summary && <p className="mt-2">{fmt(loc(c.summary, lang), profile.facts, lang)}</p>}
            </div>

            <div className="mt-6 space-y-7 border-l border-line pl-5 lg:col-span-3 lg:mt-0">
              {c.roles.map((r) => (
                <div key={r.id}>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[15px]">{loc(r.title, lang)}</h3>
                    <span className="shrink-0 text-[13px] tabular-nums text-muted">{formatPeriod(r.start, r.end, lang)}</span>
                  </div>
                  <p className="text-[13px] text-muted">{d.kind[r.kind]}</p>
                  <ul className="dash-list mt-3">
                    {publishedBullets(r.bullets).map((b, i) => (
                      <li key={i}>{loc(b.text, lang)}</li>
                    ))}
                  </ul>
                  {r.skills.length > 0 && <p className="mt-3 text-[13px] text-muted">{r.skills.join(' · ')}</p>}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <Section side title={d.skills} step={3 + companies.length}>
        <dl className="space-y-2">
          {skills.groups.map((g) => (
            <div key={g.id} className="grid grid-cols-[6.5rem_1fr] gap-x-4">
              <dt className="text-muted">{loc(g.label, lang)}</dt>
              <dd>{g.items.join(' · ')}</dd>
            </div>
          ))}
          <div className="grid grid-cols-[6.5rem_1fr] gap-x-4">
            <dt className="text-muted">{d.also}</dt>
            <dd className="text-muted">{skills.also.join(' · ')}</dd>
          </div>
        </dl>
      </Section>

      <Section side title={d.education} step={4 + companies.length}>
        <ul className="space-y-3">
          {education.degrees.map((e) => (
            <li key={e.school} className="flex items-baseline justify-between gap-4">
              <span>
                <span className="text-fg">{loc(e.title, lang)}</span>
                <span className="block text-[14px] text-muted">{e.school}</span>
              </span>
              <span className="shrink-0 text-[13px] tabular-nums text-muted">
                {formatYearMonth(e.start, lang).split(' ')[1]} – {e.end ? formatYearMonth(e.end, lang).split(' ')[1] : ''}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section side title={d.certifications} step={5 + companies.length}>
        <ul className="dash-list">
          {education.certifications.map((c, i) => (
            <li key={i}>
              {loc(c.title, lang)}
              {c.status === 'in-progress' && <span className="text-muted"> ({d.inProgress})</span>}
            </li>
          ))}
        </ul>
      </Section>

      <Section side title={d.languages} step={6 + companies.length}>
        <ul className="space-y-1">
          {education.languages.map((l, i) => (
            <li key={i}>
              <span className="text-fg">{loc(l.name, lang)}</span>
              <span className="text-muted"> · {loc(l.level, lang)}</span>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
