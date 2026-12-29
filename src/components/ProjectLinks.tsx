import type { Project } from '../content/types'

export function ProjectLinks({ project }: { project: Project }) {
  if (!project.links?.length) return null
  return (
    <ul className="relative z-10 flex items-center gap-6">
      {project.links.map((l) => (
        <li key={l.url} className="relative flex items-center gap-3">
          <a href={l.url} target="_blank" rel="noreferrer" className="text-link inline-block py-2.5">
            {l.label}
            <span className="sr-only"> for {project.title}</span>
          </a>
          {/* Beside the link on wide cards, just under it on narrow ones */}
          {l.note && (
            <span className="pointer-events-none absolute top-full left-0 -mt-2 text-xs whitespace-nowrap text-muted @[27.75rem]:static @[27.75rem]:mt-0">
              {l.note}
            </span>
          )}
        </li>
      ))}
    </ul>
  )
}
