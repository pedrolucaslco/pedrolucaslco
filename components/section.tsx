import { enter } from '@/lib/enter'

export function Section({
  title,
  children,
  step,
  side = false,
  className = '',
}: {
  title: string
  children: React.ReactNode
  step?: number
  /** On desktop, put the title in the first of four columns. */
  side?: boolean
  className?: string
}) {
  return (
    <section className={`mt-14 ${side ? 'lg:grid lg:grid-cols-4 lg:gap-x-5' : ''} ${className}`} {...(step !== undefined && enter(step))}>
      <h2 className="mb-4 text-[13px] font-normal tracking-wide text-muted">{title}</h2>
      <div className={side ? 'lg:col-span-3' : undefined}>{children}</div>
    </section>
  )
}
