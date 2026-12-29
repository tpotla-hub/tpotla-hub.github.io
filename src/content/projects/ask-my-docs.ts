import type { Project } from '../types'

export default {
  order: 7,
  title: 'Ask My Docs',
  date: 'Dec 2026',
  summary: 'Upload a PDF, ask questions, and see which passages each answer used.',
  tags: ['AI'],
  builtWith: ['Python', 'Gemini API', 'FAISS', 'Streamlit'],
  skills: ['RAG'],
  links: [{ label: 'Code', url: 'https://github.com/tpotla-hub/ask-my-docs-gemini' }],
} satisfies Project
