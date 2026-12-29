import type { Project } from '../types'

export default {
  order: 1,
  title: 'Cerberus',
  date: 'Dec 2026',
  summary: 'Security alert triage with an LLM agent.',
  tags: ['AI', 'Software'],
  problem: 'Security teams get more login alerts than they can review.',
  built:
    'A pipeline that scores login activity, sends only suspicious cases to a read-only LLM agent, and routes them to an analyst.',
  results: [
    'Cut review load by 78.9% on held-out test days of the LANL dataset.',
    'Caught 82.1% of red-team events (317 of 386) on the same days.',
    'LLM cost was $1.02 per 1,000 incidents.',
  ],
  builtWith: ['Python', 'Claude API', 'scikit-learn', 'DuckDB', 'Streamlit'],
  skills: [
    'Agents and tool use',
    'SQL',
    'GitHub Actions',
    'Anomaly scoring',
    'Model evaluation',
    'Precision and recall',
    'Baseline comparison',
    'Held-out testing',
    'Data leakage prevention',
  ],
  links: [{ label: 'Code', url: 'https://github.com/tpotla-hub/Cerberus' }],
} satisfies Project
