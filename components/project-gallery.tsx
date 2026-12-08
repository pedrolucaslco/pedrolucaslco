import Link from 'next/link'
import { ProjectIcon } from './project-icon'
import type { WorkItem } from './work-list'

/** Dribbble-like grid: up to 4 columns. */
export function ProjectGallery({ items }: { items: WorkItem[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-7 md:grid-cols-3 lg:grid-cols-4">
      {items.map((item) => (
        <li key={item.slug}>
          <Link href={item.href} className="group block">
            <span className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-line bg-soft">
              {item.cover ? (
                // The title below names the link, so the thumbnail is decorative here.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.cover}
                  alt=""
                  loading="lazy"
                  className={`size-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${item.coverFocus === 'left' ? 'object-left-top' : 'object-top'}`}
                />
              ) : (
                <ProjectIcon name={item.icon} size={36} className="text-muted" />
              )}
            </span>
            <span className="mt-2 block text-[14px] leading-snug text-fg transition-colors group-hover:text-accent">{item.title}</span>
            <span className="block text-[13px] tabular-nums text-muted">
              {item.year ? `${item.typeLabel} · ${item.year}` : item.typeLabel}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
