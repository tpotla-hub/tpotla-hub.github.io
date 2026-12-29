import type { Project } from '../types'

export default {
  order: 4,
  title: 'Dead AIr',
  date: 'Dec 2026, in progress',
  summary: 'A horror mystery you play over a phone call.',
  tags: ['AI'],
  built: 'Claude voices your detective partner while the server controls the story. Act 1 is built.',
  builtWith: ['Python', 'FastAPI', 'Twilio', 'Claude API'],
  links: [{ label: 'Code', url: 'https://github.com/tpotla-hub/Dead-AIr' }],
} satisfies Project
