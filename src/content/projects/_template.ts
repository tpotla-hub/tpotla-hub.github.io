import type { Project } from '../types'

// Copy this file, rename it (for example my-project.ts) and fill it in.
// Delete any optional line you don't need.
export default {
  order: 9,
  title: 'Project name',
  date: 'Jan 2027',
  summary: 'One short sentence that says what it is.',
  tags: ['AI'], // any of: 'AI', 'Full-stack', 'Software'
  builtWith: ['Tool', 'Tool'],

  // Optional
  skills: ['RAG'],
  links: [{ label: 'Code', url: 'https://github.com/' }],
  problem: 'What was wrong or missing.',
  built: 'What you made.',
  results: ['One full sentence per result.'],
} satisfies Project
