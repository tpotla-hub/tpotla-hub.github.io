import type { Tag } from '../content/types'

type RoleColors = { text: string; tint: string; line: string; selected: string; card: string; skill: string }

// Where each role color is used. The colors themselves are at the top of index.css.
// The class names are written out in full because Tailwind only finds whole names.
export const roleColors: Record<Tag, RoleColors> = {
  AI: {
    text: 'text-ai',
    tint: 'bg-ai-tint',
    line: 'bg-ai',
    selected: 'aria-pressed:text-ai',
    card: 'hover:border-ai has-focus-visible:border-ai',
    skill: 'hover:bg-ai-tint hover:text-ai hover:decoration-ai aria-expanded:text-ai aria-expanded:decoration-ai',
  },
  Software: {
    text: 'text-software',
    tint: 'bg-software-tint',
    line: 'bg-software',
    selected: 'aria-pressed:text-software',
    card: 'hover:border-software has-focus-visible:border-software',
    skill:
      'hover:bg-software-tint hover:text-software hover:decoration-software aria-expanded:text-software aria-expanded:decoration-software',
  },
  'Full-stack': {
    text: 'text-fullstack',
    tint: 'bg-fullstack-tint',
    line: 'bg-fullstack',
    selected: 'aria-pressed:text-fullstack',
    card: 'hover:border-fullstack has-focus-visible:border-fullstack',
    skill:
      'hover:bg-fullstack-tint hover:text-fullstack hover:decoration-fullstack aria-expanded:text-fullstack aria-expanded:decoration-fullstack',
  },
}
