/** The project filters, in the order they appear. */
export const tags = ['AI', 'Full-stack', 'Software'] as const
export type Tag = (typeof tags)[number]

// Anything marked "?" is optional. Leave it out and the page leaves it out too.
export type Project = {
  /** The project's place in its group: those with a code link come first, then the rest. */
  order: number
  title: string
  date: string
  /** One short sentence. Up to about 100 characters keeps the cards the same height. */
  summary: string
  tags: Tag[]
  builtWith: string[]
  /** Skills this project shows that are not tools, such as 'RAG'. Spell them as in content/skills. */
  skills?: string[]
  /** Label the code link 'Code': it moves the project up. `note` is optional small print by a link. */
  links?: { label: string; url: string; note?: string }[]

  // Shown when the card is opened. With none of these, the card has no Details button.
  problem?: string
  built?: string
  /** One sentence each. */
  results?: string[]
}

export type Experience = {
  order: number
  role: string
  company: string
  dates: string
  /** Left out of the page if there is none. */
  location?: string
  /** One sentence about the whole job. */
  summary?: string
  points: { label: string; text: string }[]
  /** The row of small tags under the job. */
  tools?: string[]
  /** Skills this job shows that are not in `tools`. Spell them as in content/skills. */
  skills?: string[]
}

export type SkillGroup = {
  order: number
  title: string
  /** The role whose color the group uses. */
  role: Tag
  skills: string[]
}
