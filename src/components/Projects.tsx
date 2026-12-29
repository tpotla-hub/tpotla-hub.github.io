import { useEffect, useRef, useState } from 'react'
import { projects } from '../content'
import { tags, type Tag } from '../content/types'
import { ProjectCard } from './ProjectCard'
import { roleColors } from './roleColors'

export function Projects() {
  const [filter, setFilter] = useState<Tag | 'All'>('All')
  const shown = projects.filter((p) => filter === 'All' || p.tags.includes(filter))

  // A link to a project that the filter is hiding: show everything, then go to it.
  const goTo = useRef<string>(undefined)
  useEffect(() => {
    const onHash = () => {
      const id = window.location.hash.slice(1)
      if (!projects.some((p) => p.id === id)) return
      if (document.getElementById(id)) return
      goTo.current = id
      setFilter('All')
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  useEffect(() => {
    if (goTo.current) document.getElementById(goTo.current)?.scrollIntoView()
    goTo.current = undefined
  }, [filter])

  return (
    <section id="projects" aria-labelledby="projects-heading" className="page py-20 sm:py-28">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-5">
        <h2 id="projects-heading" className="text-3xl sm:text-4xl">
          Projects
        </h2>
        <div role="group" aria-label="Filter projects" className="-mx-2.5 flex flex-wrap">
          {(['All', ...tags] as const).map((tag) => (
            <button
              key={tag}
              type="button"
              aria-pressed={filter === tag}
              onClick={() => setFilter(tag)}
              className={`min-h-11 px-2.5 text-muted decoration-2 underline-offset-[6px] transition-colors hover:text-ink aria-pressed:font-medium aria-pressed:underline ${
                tag === 'All' ? 'aria-pressed:text-ink' : roleColors[tag].selected
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">
        Showing {shown.length} of {projects.length} projects
      </p>

      {/* items-start: opening one card leaves its neighbour as it was */}
      <ul className="mt-10 grid items-start gap-6 md:grid-cols-2">
        {shown.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  )
}
