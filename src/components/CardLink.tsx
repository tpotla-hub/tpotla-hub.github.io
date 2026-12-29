import type { ReactNode } from 'react'

/** A link to a project or job on this page. */
export function CardLink({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={`#${id}`}
      className={className}
      onClick={() => {
        // Browsers stay silent when the address already ends in this #id, so say it again.
        if (window.location.hash === `#${id}`) window.dispatchEvent(new HashChangeEvent('hashchange'))
      }}
    >
      {children}
    </a>
  )
}
