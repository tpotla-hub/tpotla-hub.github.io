import type { Project } from '../types'

export default {
  order: 2,
  title: 'Triagist',
  date: 'Dec 2026',
  summary: 'GitHub issue triage bot.',
  tags: ['AI', 'Software'],
  problem: 'Many issue bots reply to everything and are often wrong, so people ignore them.',
  built:
    'A GitHub App that drafts the first reply to a new issue, using only suggestion types that passed a backtest on the project’s history.',
  results: [
    'Scored 0.48 macro F1 vs 0.35 for the best non-LLM baseline, over 1,558 past issues.',
    'LLM cost was about $0.0006 per issue.',
  ],
  builtWith: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Claude API', 'Docker', 'Streamlit'],
  skills: [
    'Hybrid search',
    'LLM evaluation',
    'SQL',
    'Text classification',
    'F1 score',
    'Model evaluation',
    'Precision and recall',
    'Baseline comparison',
    'Held-out testing',
    'Data leakage prevention',
  ],
  links: [
    { label: 'Code', url: 'https://github.com/tpotla-hub/Triagist' },
    { label: 'Demo', url: 'https://triagist.streamlit.app', note: 'May take a minute to wake up.' },
  ],
} satisfies Project
