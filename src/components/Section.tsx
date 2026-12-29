import type { ReactNode } from 'react'

type SectionProps = { id: string; title: string; className?: string; children: ReactNode }

/**
 * A page section: heading in the first of four columns, content in the other three.
 * The last one grows on tall screens, so the section before it can still reach the top.
 */
export function Section({ id, title, className = '', children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`last:min-h-[calc(100svh-35rem)] ${className}`}>
      <div className="page grid gap-x-8 gap-y-10 py-20 sm:py-28 lg:grid-cols-4">
        <h2 id={`${id}-heading`} className="text-3xl sm:text-4xl">
          {title}
        </h2>
        <div className="lg:col-span-3">{children}</div>
      </div>
    </section>
  )
}
