import { experience } from '../content'
import { Section } from './Section'

export function Experience() {
  return (
    <Section id="experience" title="Experience" className="bg-software-tint">
      <ol className="grid gap-16">
        {experience.map((job) => (
          <li key={job.id} id={job.id} className="scroll-mt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-2xl text-software">{job.company}</h3>
              <p className="font-mono text-sm text-software">{job.dates}</p>
            </div>
            <p className="mt-1 text-muted">
              {job.role}
              {job.location && `, ${job.location}`}
            </p>

            <div className="mt-5 max-w-[46rem] text-[1.0625rem] leading-relaxed">
              {job.summary && <p>{job.summary}</p>}
              <ul className="mt-5 grid gap-3">
                {job.points.map((point) => (
                  <li key={point.label} className="text-pretty">
                    <span className="font-medium">{point.label}:</span> {point.text}
                  </li>
                ))}
              </ul>
            </div>

            {job.tools && (
              <ul aria-label="Tools" className="mt-6 flex flex-wrap gap-2 font-mono text-xs">
                {job.tools.map((tool) => (
                  <li key={tool} className="rounded-[3px] border bg-card px-2 py-1">
                    {tool}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  )
}
