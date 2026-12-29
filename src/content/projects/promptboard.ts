import type { Project } from '../types'

export default {
  order: 3,
  title: 'PromptBoard',
  date: 'Dec 2026',
  summary: 'Prompt-to-Figma dashboard plugin.',
  tags: ['Full-stack', 'AI'],
  problem: 'AI design tools often give you a picture you can’t edit.',
  built:
    'A Figma plugin that turns one sentence into an editable dashboard. The model picks the content, and a design system in code controls the look.',
  results: [
    'Each dashboard costs about 1 to 3 cents.',
    'Output is checked against a schema, with up to three attempts.',
  ],
  builtWith: ['TypeScript', 'Figma Plugin API', 'Claude API', 'Cloudflare Workers', 'Hono', 'Zod'],
  links: [{ label: 'Code', url: 'https://github.com/tpotla-hub/PromptBoard' }],
} satisfies Project
