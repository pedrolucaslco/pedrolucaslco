import { enter } from '@/lib/enter'
import { loc } from '@/lib/content/format'
import { getProjects, getStudio } from '@/lib/content/load'
import { dict, type Lang } from '@/lib/i18n'
import { pageMeta } from '@/lib/meta'
import { toWorkItem } from '@/lib/work'
import { RichText } from '../rich-text'
import { Section } from '../section'
import { ProjectGallery } from '../project-gallery'

export const studioMetadata = (lang: Lang) =>
  pageMeta({ lang, path: '/studio-seven/', title: 'Studio Seven', description: dict[lang].studio.description })

export function StudioPage({ lang }: { lang: Lang }) {
  const d = dict[lang].studio
  const studio = getStudio()
  const work = getProjects().filter((p) => p.studio)

  return (
    <>
      <header {...enter(2)}>
        <h1 className="text-[17px]">{studio.name}</h1>
        <p className="mt-1 text-muted">{loc(studio.tagline, lang)}</p>
      </header>

      <div className="mt-8 grid gap-4 lg:grid-cols-2 lg:gap-10" {...enter(3)}>
        {loc(studio.about, lang).map((t, i) => (
          <p key={i}>
            <RichText text={t} />
          </p>
        ))}
      </div>

      <Section side title={d.services} step={4}>
        <ul className="dash-list">
          {studio.services.map((s, i) => (
            <li key={i}>{loc(s, lang)}</li>
          ))}
        </ul>
      </Section>

      {work.length > 0 && (
        <Section title={d.work} step={5}>
          <ProjectGallery items={work.map((p) => toWorkItem(p, lang))} />
        </Section>
      )}

      <Section side title={d.clients} step={6}>
        <p>{studio.clients.join(' · ')}</p>
      </Section>

      <Section side title={d.contact} step={7}>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          <li>
            <a href={studio.contact.instagram} className="link" target="_blank" rel="noopener noreferrer">
              {d.instagram} ↗
            </a>
          </li>
          <li>
            <a href={`mailto:${studio.contact.email}`} className="link">
              {studio.contact.email}
            </a>
          </li>
        </ul>
      </Section>
    </>
  )
}
