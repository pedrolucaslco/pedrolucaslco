// Validates all content/ files and cross-references. Run: npm run content:check
// Node >= 22.18 runs this TypeScript file directly (type stripping).
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import {
  getCompanies,
  getEducation,
  getProfile,
  getProjects,
  getResumes,
  getSkills,
  getStudio,
} from '../lib/content/load.ts'

const errors: string[] = []
const warnings: string[] = []

try {
  const { photo } = getProfile()
  if (photo && !existsSync(join(process.cwd(), 'public', photo.file))) errors.push(`profile: photo "${photo.file}" not found in public/`)
  getSkills()
  getEducation()
  getStudio()
  const companies = getCompanies()
  const projects = getProjects({ includeDrafts: true })
  const resumes = getResumes()
  const skills = getSkills()

  const roleIds = new Set<string>()
  for (const c of companies) {
    for (const r of c.roles) {
      if (roleIds.has(r.id)) errors.push(`duplicate role id: ${r.id}`)
      roleIds.add(r.id)
      const pending = r.bullets.filter((b) => !b.verified).length
      if (pending) warnings.push(`${r.id}: ${pending} bullet(s) with verified: false (hidden until confirmed)`)
    }
  }

  const slugs = new Set(projects.map((p) => p.slug))
  for (const p of projects) {
    if (!p.hasBody.pt && !p.hasBody.en) errors.push(`project ${p.slug}: needs pt.mdx or en.mdx`)
    else if (!p.hasBody.pt || !p.hasBody.en) warnings.push(`project ${p.slug}: missing ${p.hasBody.pt ? 'en' : 'pt'}.mdx (falls back to the other language)`)
    if (p.cover && !existsSync(join(process.cwd(), 'content', 'projects', p.slug, 'assets', p.cover)))
      errors.push(`project ${p.slug}: cover "${p.cover}" not found in assets/`)
    if (p.cover && !p.coverAlt) errors.push(`project ${p.slug}: cover needs coverAlt`)
    if (p.draft) warnings.push(`project ${p.slug}: draft (not published)`)
  }

  const groupIds = new Set(skills.groups.map((g) => g.id))
  for (const r of resumes) {
    for (const role of r.roles) if (!roleIds.has(role.id)) errors.push(`resume ${r.id}: unknown role ${role.id}`)
    for (const s of r.projects) if (!slugs.has(s)) errors.push(`resume ${r.id}: unknown project ${s}`)
    for (const g of r.skillGroups) if (!groupIds.has(g)) errors.push(`resume ${r.id}: unknown skill group ${g}`)
  }

  console.log(
    `content:check  ${companies.length} companies, ${roleIds.size} roles, ${projects.length} projects, ${resumes.length} resumes`,
  )
} catch (e) {
  errors.push(e instanceof Error ? e.message : String(e))
}

for (const w of warnings) console.warn(`  warn  ${w}`)
if (errors.length) {
  for (const e of errors) console.error(`  ERROR ${e}`)
  process.exit(1)
}
console.log('content:check  ok')
