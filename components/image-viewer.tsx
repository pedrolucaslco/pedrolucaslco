'use client'

import { IconChevronLeft, IconChevronRight, IconX } from '@tabler/icons-react'
import { useRef, useState } from 'react'

export type ViewerImage = { src: string; alt: string }
export type ViewerLabels = { zoom: string; close: string; previous: string; next: string }

/** Thumbnails that open full screen, with previous/next and close. Arrow keys and Esc work too. */
export function ImageViewer({
  images,
  labels,
  className,
  imageClassName,
  lazy = false,
}: {
  images: ViewerImage[]
  labels: ViewerLabels
  /** Layout of the thumbnail list. */
  className?: string
  imageClassName?: string
  lazy?: boolean
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState<number | null>(null)
  const current = index === null ? null : images[index]
  const many = images.length > 1

  const open = (i: number) => {
    setIndex(i)
    dialog.current?.showModal()
  }
  const close = () => dialog.current?.close()
  const step = (delta: number) => setIndex((i) => (i === null ? i : (i + delta + images.length) % images.length))

  return (
    <>
      <ul className={className}>
        {images.map((image, i) => (
          <li key={image.src}>
            <button type="button" className="block w-full cursor-zoom-in" aria-label={`${labels.zoom}: ${image.alt}`} onClick={() => open(i)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image.src} alt={image.alt} loading={lazy ? 'lazy' : undefined} className={imageClassName} />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={current?.alt}
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1)
          if (e.key === 'ArrowRight') step(1)
        }}
      >
        {current && (
          // A click on the dark area (not on the picture or a control) closes the viewer.
          <div className="flex size-full items-center justify-center p-4" onClick={(e) => e.target === e.currentTarget && close()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.src} alt={current.alt} className="h-full w-auto max-w-full object-contain" />
            <button type="button" className="lightbox-control top-4 right-4" aria-label={labels.close} onClick={close}>
              <IconX size={22} stroke={1.5} aria-hidden="true" />
            </button>
            {many && (
              <>
                <button type="button" className="lightbox-control top-1/2 left-4 -translate-y-1/2" aria-label={labels.previous} onClick={() => step(-1)}>
                  <IconChevronLeft size={24} stroke={1.5} aria-hidden="true" />
                </button>
                <button type="button" className="lightbox-control top-1/2 right-4 -translate-y-1/2" aria-label={labels.next} onClick={() => step(1)}>
                  <IconChevronRight size={24} stroke={1.5} aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  )
}
