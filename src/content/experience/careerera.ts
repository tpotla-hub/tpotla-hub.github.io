import type { Experience } from '../types'

export default {
  order: 2,
  role: 'Software Engineering Intern',
  company: 'CareerEra',
  location: 'Hyderabad, India',
  dates: 'May 2023 to Aug 2023',
  summary: 'Made high-traffic APIs faster and more reliable, and standardized the interface with shared components.',
  points: [
    {
      label: 'Performance',
      text: 'Diagnosed slow queries behind high-traffic APIs and added targeted PostgreSQL indexes, improving response times and reliability.',
    },
    { label: 'Backend', text: 'Developed Node.js REST APIs backed by PostgreSQL.' },
    {
      label: 'Frontend',
      text: 'Built reusable React and Tailwind CSS components that standardized the UI and reduced duplicate code.',
    },
    {
      label: 'Quality',
      text: 'Cut UI-related bugs by about 30% by replacing one-off interface code with the shared components.',
    },
  ],
  tools: ['Node.js', 'PostgreSQL', 'React', 'Tailwind CSS'],
} satisfies Experience
