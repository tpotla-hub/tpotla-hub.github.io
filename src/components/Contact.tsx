import { resumeUrl } from '../content'
import { profile } from '../content/profile'
import { CopyButton } from './CopyButton'
import { Section } from './Section'

export function Contact() {
  const links = [
    { label: 'LinkedIn', url: profile.linkedin },
    { label: 'GitHub', url: profile.github },
    ...(resumeUrl ? [{ label: 'Resume', url: resumeUrl }] : []),
  ]
  return (
    <Section id="contact" title="Contact" className="bg-ai-tint">
      <p className="text-2xl leading-[1.4] tracking-[-0.015em] sm:text-[1.75rem]">{profile.location}</p>
      <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-1 text-lg">
        <li className="flex items-center gap-3">
          <a href={`mailto:${profile.email}`} className="text-link inline-block py-2.5">
            {profile.email}
          </a>
          <CopyButton text={profile.email} label="Copy email address" />
        </li>
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.url} target="_blank" rel="noreferrer" className="text-link inline-block py-2.5">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
