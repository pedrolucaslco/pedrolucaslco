// Reads and validates everything under content/. Runs at build time only (Node, no browser).
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'
import type { z } from 'zod'
import {
  Company,
  Education,
  Profile,
  ProjectMeta,
  Resume,
  Skills,
  Studio,
  type Lang,
} from './schema.ts'

const ROOT = join(process.cwd(), 'content')

function readYaml<S extends z.ZodType>(file: string, schema: S): z.infer<S> {
  const raw = parse(readFileSync(join(ROOT, file), 'utf8'))
  const result = schema.safeParse(raw)
  if (!result.success) {
    const issues = result.error.issues.map((i) => `  - ${i.path.join('.') || '(root)'}: ${i.message}`).join('\n')
    throw new Error(`Invalid content/${file}\n${issues}`)
  }
  return result.data
}

const yamlFiles = (dir: string) =>
  readdirSync(join(ROOT, dir))
    .filter((f) => f.endsWith('.yml'))
    .sort()

export const getProfile = () => readYaml('profile.yml', Profile)
export const getSkills = () => readYaml('skills.yml', Skills)
export const getEducation = () => readYaml('education.yml', Education)
export const getStudio = () => readYaml('studio-seven.yml', Studio)

export function getCompanies() {
  return yamlFiles('experience')
    .map((f) => readYaml(`experience/${f}`, Company))
    .sort((a, b) => a.order - b.order)
}

export function getResumes() {
  return yamlFiles('resumes').map((f) => readYaml(`resumes/${f}`, Resume))
}

export function getResume(id: string) {
  return getResumes().find((r) => r.id === id)
}

export type Project = ProjectMeta & { slug: string; hasBody: Record<Lang, boolean> }

export function getProjects({ includeDrafts = false } = {}): Project[] {
  const dir = join(ROOT, 'projects')
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => {
      const meta = readYaml(`projects/${d.name}/meta.yml`, ProjectMeta)
      return {
        ...meta,
        slug: d.name,
        hasBody: {
          pt: existsSync(join(dir, d.name, 'pt.mdx')),
          en: existsSync(join(dir, d.name, 'en.mdx')),
        },
      }
    })
    .filter((p) => includeDrafts || !p.draft)
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || b.rank - a.rank || a.slug.localeCompare(b.slug))
}

export function getProject(slug: string) {
  return getProjects().find((p) => p.slug === slug)
}

/** MDX body for a language; falls back to the other language when missing. */
export function getProjectBody(slug: string, lang: Lang): { source: string; fallback: boolean } | null {
  const order: Lang[] = lang === 'pt' ? ['pt', 'en'] : ['en', 'pt']
  for (const l of order) {
    const file = join(ROOT, 'projects', slug, `${l}.mdx`)
    if (existsSync(file)) return { source: readFileSync(file, 'utf8'), fallback: l !== lang }
  }
  return null
}

/** Bullets that may be published (verified only). */
export const publishedBullets = <T extends { verified: boolean }>(bullets: T[]) => bullets.filter((b) => b.verified)
