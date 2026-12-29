import type { Tag } from './types'

export const profile = {
  name: 'Tanmai Potla',
  // Each role is shown in the color of its tag.
  roles: [
    { name: 'AI Engineer', tag: 'AI' },
    { name: 'Software Engineer', tag: 'Software' },
    { name: 'Full-Stack Developer', tag: 'Full-stack' },
  ] satisfies { name: string; tag: Tag }[],
  headline: 'I build AI products, from the model to the interface.',
  /** The words of the headline shown in wine. */
  highlight: 'AI products',
  email: 'tpotla@asu.edu',
  github: 'https://github.com/tpotla-hub',
  linkedin: 'https://linkedin.com/in/tanmai-potla-6895523b9',
  location: 'Based in Phoenix, open to relocating.',
}
