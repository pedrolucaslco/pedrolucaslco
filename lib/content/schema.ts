// Single source of truth for the shape of everything under content/.
// Validated at build time (npm run content:check). Keep in sync with AGENTS.md.
import { z } from 'zod'
import { PROJECT_ICONS } from '../project-icons.ts'

export const LANGS = ['pt', 'en'] as const
export type Lang = (typeof LANGS)[number]

/** A string in both languages. */
export const L = z.object({ pt: z.string().min(1), en: z.string().min(1) })
export type L = z.infer<typeof L>

/** A list of strings (paragraphs, items) in both languages. */
export const LList = z.object({ pt: z.array(z.string().min(1)).min(1), en: z.array(z.string().min(1)).min(1) })
export type LList = z.infer<typeof LList>

const YearMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'use YYYY-MM')
const Url = z.string().regex(/^(https?:\/\/|mailto:)/, 'must start with http(s):// or mailto:')
const Slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)

export const Link = z.object({ label: z.string().min(1), url: Url })
export type Link = z.infer<typeof Link>

// ---------- profile.yml ----------
export const Profile = z.object({
  name: z.string(),
  location: L,
  email: z.string().email(),
  /** Short line under the name, e.g. "Full Stack Developer @ EasySchool". */
  role: L,
  /** Positioning headline for SEO and CVs. */
  headline: L,
  /** Meta description of the home page. */
  description: L,
  /** Profile picture: square image inside public/, shown as a circle on the home page. */
  photo: z.object({ file: z.string().min(1), alt: L }).optional(),
  /** Paragraphs. May contain tokens: {users} {schools} {designYears} {devYears}. */
  bio: LList,
  /** Short handwritten aside next to the photo on the home page. */
  note: L.optional(),
  /** Verified numbers. Edit here only — never hardcode them in text. */
  facts: z.object({
    users: z.number().int().positive(),
    schools: z.number().int().positive(),
    designSince: YearMonth,
    devSince: YearMonth,
  }),
  links: z.array(Link.extend({ id: z.enum(['github', 'linkedin', 'instagram', 'studio', 'email']) })),
})
export type Profile = z.infer<typeof Profile>

// ---------- experience/*.yml ----------
export const Bullet = z.object({
  text: L,
  /** Used by resumes/*.yml to pick bullets. Vocabulary: dev ux ui design brand social editorial. */
  tags: z.array(z.string()).default([]),
  /** false = proposed by AI/not yet confirmed by Pedro. Shown nowhere until set to true. */
  verified: z.boolean().default(true),
})
export type Bullet = z.infer<typeof Bullet>

export const Role = z.object({
  id: Slug,
  title: L,
  start: YearMonth,
  end: YearMonth.nullable(),
  kind: z.enum(['full-time', 'freelance', 'own-business']),
  bullets: z.array(Bullet).default([]),
  skills: z.array(z.string()).default([]),
})
export type Role = z.infer<typeof Role>

export const Company = z.object({
  id: Slug,
  name: z.string(),
  /** Parent organization, e.g. Swisslink for EasySchool. */
  org: z.string().optional(),
  url: Url.optional(),
  location: z.string().optional(),
  remote: z.boolean().default(false),
  /** Order on the page (lower first). */
  order: z.number().int(),
  summary: L.optional(),
  roles: z.array(Role).min(1),
})
export type Company = z.infer<typeof Company>

// ---------- skills.yml / education.yml ----------
export const Skills = z.object({
  groups: z.array(z.object({ id: Slug, label: L, items: z.array(z.string()).min(1) })),
  /** Secondary tools/interests: shown on the site, left out of resumes. */
  also: z.array(z.string()),
})
export type Skills = z.infer<typeof Skills>

export const Education = z.object({
  degrees: z.array(
    z.object({
      school: z.string(),
      title: L,
      start: YearMonth,
      end: YearMonth.nullable(),
    }),
  ),
  certifications: z.array(z.object({ title: L, status: z.enum(['done', 'in-progress']).default('done') })),
  languages: z.array(z.object({ name: L, level: L })),
})
export type Education = z.infer<typeof Education>

// ---------- projects/<slug>/meta.yml ----------
export const ProjectMeta = z.object({
  title: L,
  /** One-line subtitle. Leave out when the author's own text should stand alone. */
  summary: L.optional(),
  type: z.enum(['dev', 'game', 'design', 'tool']),
  /** Leave out when not confirmed; undated projects are listed last. */
  year: z.number().int().min(2015).max(2100).optional(),
  /** Order inside the same year: higher comes first. */
  rank: z.number().int().default(0),
  /** Tabler icon shown next to the title. Options in lib/project-icons.ts. */
  icon: z.enum(PROJECT_ICONS),
  featured: z.boolean().default(false),
  /** draft = not published anywhere (use when content is still thin). */
  draft: z.boolean().default(false),
  status: z.enum(['live', 'archived', 'wip']).default('live'),
  /** Done under Studio Seven (shown on /studio-seven). */
  studio: z.boolean().default(false),
  client: z.string().optional(),
  stack: z.array(z.string()).default([]),
  credits: z.array(z.object({ role: L, name: z.string(), url: Url.optional() })).default([]),
  links: z.array(Link).default([]),
  /** File inside the project's assets/ folder. */
  cover: z.string().optional(),
  coverAlt: L.optional(),
  /** Side kept when the gallery crops a wide cover to 4:3. */
  coverFocus: z.enum(['left', 'center']).optional(),
  /** Images from assets/ shown as a grid on the project page (replaces the cover there). */
  gallery: z.array(z.object({ file: z.string().min(1), alt: L })).default([]),
})
export type ProjectMeta = z.infer<typeof ProjectMeta>

// ---------- studio-seven.yml ----------
export const Studio = z.object({
  name: z.string(),
  tagline: L,
  about: LList,
  services: z.array(L).min(1),
  clients: z.array(z.string()),
  contact: z.object({ email: z.string().email(), instagram: Url }),
})
export type Studio = z.infer<typeof Studio>

// ---------- resumes/*.yml ----------
export const Resume = z.object({
  id: Slug,
  label: L,
  headline: L,
  summary: LList,
  /** A bullet is included if it shares at least one tag with this list. */
  tags: z.array(z.string()).min(1),
  roles: z.array(z.object({ id: Slug, maxBullets: z.number().int().min(0).default(3) })).min(1),
  projects: z.array(Slug).default([]),
  skillGroups: z.array(Slug).min(1),
})
export type Resume = z.infer<typeof Resume>
