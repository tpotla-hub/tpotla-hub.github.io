import type { Experience } from '../types'

// Copy this file, rename it (for example company-name.ts) and fill it in.
// Delete any optional line you don't need.
export default {
  order: 1,
  role: 'Job title',
  company: 'Company',
  dates: 'Jan 2027 to Mar 2027',
  points: [{ label: 'Backend', text: 'What you did and what came of it.' }],

  // Optional
  location: 'City, Country',
  summary: 'One sentence about the whole job.',
  tools: ['React'],
  skills: ['RAG'],
} satisfies Experience
