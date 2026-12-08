// Copies content/projects/<slug>/assets/* to public/_content/<slug>/* so Next can serve them.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const src = join(root, 'content', 'projects')
const dest = join(root, 'public', '_content')

rmSync(dest, { recursive: true, force: true })
mkdirSync(dest, { recursive: true })

let count = 0
for (const slug of readdirSync(src, { withFileTypes: true })) {
  if (!slug.isDirectory()) continue
  const assets = join(src, slug.name, 'assets')
  if (!existsSync(assets)) continue
  cpSync(assets, join(dest, slug.name), { recursive: true })
  count += readdirSync(assets).length
}
console.log(`sync-assets: ${count} file(s) copied to public/_content`)
