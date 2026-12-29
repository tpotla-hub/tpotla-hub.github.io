import { portrait } from '../content'
import { about } from '../content/about'
import { Section } from './Section'

export function About() {
  return (
    <Section id="about" title="About me" className="bg-fullstack-tint">
      <div className="grid gap-10 md:grid-cols-[1fr_auto] md:gap-x-8">
        {portrait.length > 0 && (
          // The width and height reserve its space, so the page does not jump when it loads.
          <img
            src={portrait[0]!.url}
            srcSet={portrait.map((p) => `${p.url} ${p.width}w`).join(', ')}
            sizes="(min-width: 80rem) 20rem, (min-width: 48rem) 16.5rem, 14rem"
            width={320}
            height={400}
            alt={about.photoAlt}
            loading="lazy"
            decoding="async"
            className="h-auto w-56 rounded-[6px] md:order-last md:w-66 xl:w-80"
          />
        )}
        <div>
          <p className="max-w-[34ch] text-2xl leading-[1.4] tracking-[-0.015em] sm:text-[1.75rem]">
            {/* An invisible joiner after each hyphen keeps words like K-pop on one line */}
            {about.text.replace(/-(?=\S)/g, '-\u2060')}
          </p>
          <dl className="mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-semibold">{fact.label}</dt>
                {fact.lines.map((line) => (
                  <dd key={line} className="mt-2 leading-snug text-muted">
                    {line}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
