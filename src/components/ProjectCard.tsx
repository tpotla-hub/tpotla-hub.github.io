import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { type ReactNode, useEffect, useId, useRef, useState } from 'react'
import type { Project } from '../content/types'
import { ProjectLinks } from './ProjectLinks'
import { roleColors } from './roleColors'

export function ProjectCard({ project }: { project: Project & { id: string } }) {
  const [open, setOpen] = useState(() => window.location.hash === `#${project.id}`)
  const still = useReducedMotion()
  const id = useId()
  const card = useRef<HTMLElement>(null)
  const openedByLink = useRef(false)

  // A link to this card, such as #cerberus, also opens it. Motion resets the scroll position
  // when it measures the details, so wait until the page has finished scrolling here.
  useEffect(() => {
    let timer: number | undefined
    const openFromLink = () => {
      openedByLink.current = true
      setOpen(true)
    }
    const onHash = () => {
      window.clearTimeout(timer)
      if (window.location.hash === `#${project.id}`) timer = window.setTimeout(openFromLink, still ? 0 : 900)
    }
    window.addEventListener('hashchange', onHash)
    return () => {
      window.removeEventListener('hashchange', onHash)
      window.clearTimeout(timer)
    }
  }, [project.id, still])

  const role = roleColors[project.tags[0]!]
  const hasDetails = !!(project.problem || project.built || project.results?.length)

  return (
    <article
      ref={card}
      id={project.id}
      aria-labelledby={`${id}-title`}
      className={`@container scroll-mt-6 rounded-[6px] border bg-card transition-colors duration-150 ${role.card}`}
    >
      {/* A set height for each card width keeps every closed card the same size. The Details button's ::after covers
          this whole block, so a click anywhere on it opens the card. */}
      <div className="relative flex min-h-[23rem] flex-col p-6 pb-4 sm:p-8 sm:pb-5 @[19.25rem]:min-h-[20.5rem] @[27.75rem]:min-h-[18.75rem] @[33.5rem]:min-h-[17.5rem]">
        {/* The line along the top, in the color of the first role */}
        <span aria-hidden className="pointer-events-none absolute -inset-px overflow-hidden rounded-[6px]">
          <span className={`block h-[3px] ${role.line}`} />
        </span>
        <h3 id={`${id}-title`} className="text-2xl">
          {project.title}
        </h3>
        <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs">
          <ul aria-label="Roles" className="flex gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className={`rounded-[3px] px-2 py-1 ${roleColors[tag].tint} ${roleColors[tag].text}`}>
                {tag}
              </li>
            ))}
          </ul>
          <p className="text-muted">{project.date}</p>
        </div>
        <p className="mt-4 leading-relaxed">{project.summary}</p>
        <p className="mt-auto pt-4 font-mono text-[0.8125rem] leading-relaxed text-muted">
          {project.builtWith.join(', ')}
        </p>

        <div className="mt-2 flex min-h-11 items-center justify-between gap-6">
          <ProjectLinks project={project} />
          {hasDetails && (
            <button
              type="button"
              aria-expanded={open}
              aria-controls={open ? `${id}-details` : undefined}
              onClick={() => setOpen(!open)}
              className="ml-auto flex min-h-11 items-center gap-2.5 font-medium text-accent outline-none after:absolute after:inset-0 after:rounded-[6px] focus-visible:after:outline-2 focus-visible:after:outline-accent"
            >
              Details
              <span className="sr-only"> for {project.title}</span>
              <svg viewBox="0 0 12 12" aria-hidden className="size-3" stroke="currentColor" strokeWidth="1.5">
                <path d="M0 6H12" />
                {!open && <path d="M6 0V12" />}
              </svg>
            </button>
          )}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && hasDetails && (
          <motion.div
            id={`${id}-details`}
            className={`overflow-hidden rounded-b-[5px] ${role.tint}`}
            onAnimationComplete={() => {
              // The page may have been too short to reach the card before it opened.
              if (openedByLink.current) {
                requestAnimationFrame(() => card.current?.scrollIntoView({ behavior: still ? 'instant' : 'smooth' }))
              }
              openedByLink.current = false
            }}
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: still ? 0 : 0.3, ease: [0.3, 0, 0.1, 1] }}
          >
            <dl className="grid gap-6 p-6 sm:p-8">
              {project.problem && <Row label="Problem">{project.problem}</Row>}
              {project.built && <Row label="What I built">{project.built}</Row>}
              {project.results && (
                <Row label="Results">
                  <ul className="grid gap-2">
                    {project.results.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </Row>
              )}
            </dl>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="font-semibold">{label}</dt>
      <dd className="mt-1.5 leading-relaxed text-pretty">{children}</dd>
    </div>
  )
}
