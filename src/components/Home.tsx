import { resumeUrl } from '../content'
import { profile } from '../content/profile'
import { Game } from './Game'
import { roleColors } from './roleColors'

export function Home() {
  const [before, after] = profile.headline.split(profile.highlight)

  return (
    <section id="home" aria-label="Home">
      <div className="page grid lg:min-h-[calc(100svh-3.5rem)] lg:grid-cols-2">
        <div className="flex flex-col justify-center pt-20 pb-12 sm:pt-28 lg:py-20 lg:pr-12">
          <h1 className="text-[clamp(3.25rem,6.6vw,5.75rem)] leading-[0.98] tracking-[-0.045em]">{profile.name}</h1>
          <p className="mt-6 max-w-[26ch] text-[clamp(1.375rem,2.2vw,1.75rem)] leading-[1.3] tracking-[-0.015em] text-balance">
            {before}
            {after !== undefined && <span className="text-accent">{profile.highlight}</span>}
            {after}
          </p>
          <p className="mt-6 font-mono text-sm leading-relaxed text-muted">
            {profile.roles.map((role, i) => (
              <span key={role.name}>
                {i > 0 && ' / '}
                <span className={`whitespace-nowrap ${roleColors[role.tag].text}`}>{role.name}</span>
              </span>
            ))}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {resumeUrl ? (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="button border-button bg-button text-white hover:border-button-hover hover:bg-button-hover"
              >
                Resume
              </a>
            ) : (
              // Preview only: the published site leaves the button out if there is no PDF.
              import.meta.env.DEV && (
                <a
                  role="link"
                  aria-disabled
                  title="Add a PDF to src/content/resume"
                  className="button border-button bg-button text-white"
                >
                  Resume
                </a>
              )
            )}
            <a href={profile.github} target="_blank" rel="noreferrer" className="button border-line hover:border-ink">
              GitHub
            </a>
          </div>
        </div>

        <div className="flex items-center py-14 lg:py-10 lg:pl-12">
          <Game />
        </div>
      </div>
    </section>
  )
}
