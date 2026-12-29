import type { Experience } from '../types'

export default {
  order: 1,
  role: 'Software Engineering Intern',
  company: 'Endless Moments LLC',
  dates: 'Aug 2025 to May 2026',
  summary: 'Worked across the backend, frontend and cloud of an AI-enhanced commission platform for sales teams.',
  points: [
    { label: 'Backend', text: 'Built Spring Boot REST APIs that serve real-time data to sales teams.' },
    {
      label: 'Frontend',
      text: 'Built React dashboard components that turn AI output into clear views for non-technical users.',
    },
    {
      label: 'AI integration',
      text: 'Connected AI-generated insights through secured endpoints, keeping model calls separate from business logic.',
    },
    {
      label: 'Cloud',
      text: 'Deployed Docker microservices on AWS EC2, and used Lambda and S3 to move heavy event-driven work off the main API.',
    },
    {
      label: 'AI quality',
      text: 'Tested model outputs for accuracy and consistency before release, and flagged unreliable results.',
    },
  ],
  tools: ['Java', 'Spring Boot', 'React', 'Docker', 'AWS EC2', 'Lambda', 'S3'],
  skills: ['AWS', 'LLM evaluation'],
} satisfies Experience
