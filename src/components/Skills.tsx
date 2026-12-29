import { useId, useState } from 'react'
import { skills, usedIn } from '../content'
import type { Tag } from '../content/types'
import { CardLink } from './CardLink'
import { roleColors } from './roleColors'
import { Section } from './Section'

export function Skills() {
  const [selected, setSelected] = useState<string>()

  return (
    <Section id="skills" title="Skills">
      <p className="text-muted">Choose an underlined skill to see where I used it.</p>
      <div className="mt-10 grid gap-10">
        {skills.map((group) => (
          <Group key={group.id} {...group} selected={selected} onSelect={setSelected} />
        ))}
      </div>
    </Section>
  )
}

type GroupProps = {
  title: string
  role: Tag
  skills: string[]
  selected?: string
  onSelect: (skill?: string) => void
}

function Group({ title, role, skills, selected, onSelect }: GroupProps) {
  const panel = useId()
  const shown = skills.find((s) => s === selected)

  return (
    <div className="grid gap-x-8 gap-y-2 sm:grid-cols-[9rem_1fr]">
      <h3 className={`py-1.5 tracking-normal ${roleColors[role].text}`}>{title}</h3>
      <div>
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          {skills.map((skill) => {
            const { projects, jobs } = usedIn(skill)
            return (
              <li key={skill}>
                {projects.length + jobs.length > 0 ? (
                  <button
                    type="button"
                    aria-expanded={skill === selected}
                    aria-controls={panel}
                    onClick={() => onSelect(skill === selected ? undefined : skill)}
                    className={`-mx-1.5 min-h-9 rounded-[3px] px-1.5 underline decoration-muted/50 underline-offset-[5px] transition-colors aria-expanded:decoration-2 ${roleColors[role].skill}`}
                  >
                    {skill}
                  </button>
                ) : (
                  <span className="inline-flex min-h-9 items-center">{skill}</span>
                )}
              </li>
            )
          })}
        </ul>
        <div id={panel} aria-live="polite">
          {shown && <Uses skill={shown} />}
        </div>
      </div>
    </div>
  )
}

function Uses({ skill }: { skill: string }) {
  const { projects, jobs } = usedIn(skill)
  const links = [
    ...projects.map((p) => ({ id: p.id, name: p.title })),
    ...jobs.map((j) => ({ id: j.id, name: j.company })),
  ]
  return (
    <p className="mt-2 leading-loose">
      <span className="text-muted">{skill}: </span>
      {links.map((l, i) => (
        <span key={l.id}>
          {i > 0 && ', '}
          <CardLink id={l.id} className="text-link whitespace-nowrap">
            {l.name}
          </CardLink>
        </span>
      ))}
    </p>
  )
}
