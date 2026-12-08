import { enter } from '@/lib/enter'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { loc } from '@/lib/content/format'
import { getProject, getProjectBody, getProjects } from '@/lib/content/load'
import { dict, href, type Lang } from '@/lib/i18n'
import { pageMeta } from '@/lib/meta'
import { assetUrl } from '@/lib/site'
import { Arrow } from '../arrow'
import { Mdx } from '../mdx'
import { ProjectIcon } from '../project-icon'
import { ImageViewer } from '../image-viewer'

export const projectParams = () => getProjects().map((p) => ({ slug: p.slug }))

export async function projectMetadata(lang: Lang, params: Promise<{ slug: string }>) {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) return {}
  // Without a summary, search engines get the first paragraph of the author's text, unchanged.
  const description = p.summary ? loc(p.summary, lang) : (getProjectBody(slug, lang)?.source.split('\n\n')[0] ?? loc(p.title, lang))
  return pageMeta({ lang, path: `/work/${slug}/`, title: loc(p.title, lang), description })
}

export async function ProjectPage({ lang, params }: { lang: Lang; params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) notFound()
  const d = dict[lang]
  const body = getProjectBody(slug, lang)

  const meta: [string, React.ReactNode][] = [[d.project.type, d.types[p.type]]]
  if (p.year) meta.unshift([d.project.year, p.year])
  if (p.client) meta.push([d.project.client, p.client])
  if (p.stack.length) meta.push([d.project.stack, p.stack.join(' · ')])
  for (const c of p.credits)
    meta.push([
      loc(c.role, lang),
      c.url ? (
        <a href={c.url} className="link" target="_blank" rel="noopener noreferrer">
          {c.name}
        </a>
      ) : (
        c.name
      ),
    ])

  return (
    <article>
      <p className="mb-8 text-[13px]" {...enter(2)}>
        <Link href={href(lang, '/work/')} className="text-muted transition-colors hover:text-fg">
          ← {d.project.back}
        </Link>
      </p>
      <header {...enter(3)}>
        <ProjectIcon name={p.icon} size={28} className="mb-3 text-muted" />
        <h1 className="text-[17px]">{loc(p.title, lang)}</h1>
        {p.summary && <p className="mt-1 text-muted">{loc(p.summary, lang)}</p>}
      </header>

      {p.cover && p.gallery.length === 0 && (
        <div className="mt-8" {...enter(4)}>
          <ImageViewer
            images={[{ src: assetUrl(`/_content/${slug}/${p.cover}`), alt: p.coverAlt ? loc(p.coverAlt, lang) : loc(p.title, lang) }]}
            labels={d.project.viewer}
            imageClassName="w-full rounded-md border border-line"
          />
        </div>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-4 lg:gap-x-5">
      <dl className="grid grid-cols-[6.5rem_1fr] content-start gap-x-4 gap-y-1 text-[14px]" {...enter(5)}>
        {meta.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-muted">{k}</dt>
            <dd className="text-text">{v}</dd>
          </div>
        ))}
      </dl>
        <div className="lg:col-span-3">
      {body && (
        <div {...enter(6)}>
          {body.fallback && <p className="mb-4 text-[13px] text-muted">{d.project.untranslated}</p>}
          <Mdx source={body.source} slug={slug} />
        </div>
      )}
      {p.links.length > 0 && (
        <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-1" {...enter(7)}>
          {p.links.map((l) => (
            <li key={l.url}>
              <a href={l.url} className="link" target="_blank" rel="noopener noreferrer">
                {l.label}
                <Arrow />
              </a>
            </li>
          ))}
        </ul>
      )}
        </div>
      </div>

      {p.gallery.length > 0 && (
        <div className="mt-10" {...enter(7)}>
          <ImageViewer
            images={p.gallery.map((image) => ({ src: assetUrl(`/_content/${slug}/${image.file}`), alt: loc(image.alt, lang) }))}
            labels={d.project.viewer}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            imageClassName="w-full rounded-xl border border-line"
            lazy
          />
        </div>
      )}
    </article>
  )
}
