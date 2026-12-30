'use client'

import { useState } from 'react'
import type { ProjectIconName } from '@/lib/project-icons'
import { ProjectGallery } from './project-gallery'

export type WorkItem = {
  slug: string
  icon: ProjectIconName
  href: string
  title: string
  year?: number
  type: 'dev' | 'game' | 'design' | 'tool'
  typeLabel: string
  cover?: string
  coverFocus?: 'left' | 'center'
}

export function WorkList({
  items,
  filters,
  empty,
}: {
  items: WorkItem[]
  filters: { value: 'all' | WorkItem['type']; label: string }[]
  empty: string
}) {
  const [active, setActive] = useState<'all' | WorkItem['type']>('all')
  const visible = active === 'all' ? items : items.filter((i) => i.type === active)

  return (
    <div>
      <div role="group" aria-label="Filter" className="mb-6 flex flex-wrap gap-x-5 gap-y-1">
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={active === f.value}
            onClick={() => setActive(f.value)}
            className={`cursor-pointer transition-colors hover:text-fg ${active === f.value ? 'text-fg' : 'text-muted'}`}
          >
            {f.label}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="text-muted">{empty}</p>
      ) : (
        <ProjectGallery items={visible} />
      )}
    </div>
  )
}
