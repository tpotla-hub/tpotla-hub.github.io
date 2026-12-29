import type { Experience, Project, SkillGroup } from './types'

// Every file in these folders is picked up automatically.
// Files whose names start with "_" (the templates) are skipped.
function load<T extends { order: number }>(files: Record<string, T>) {
  return Object.entries(files)
    .map(([path, item]) => ({ ...item, id: path.split('/').pop()!.replace('.ts', '') }))
    .sort((a, b) => a.order - b.order)
}

/** A link labelled "Code". A demo alone does not count. */
const hasCode = (project: Project) => !!project.links?.some((l) => l.label.trim().toLowerCase() === 'code')

// Projects with a code link come first. Inside each group, `order` decides.
export const projects = load(
  import.meta.glob<Project>(['./projects/*.ts', '!./projects/_*.ts'], { eager: true, import: 'default' }),
).sort((a, b) => Number(hasCode(b)) - Number(hasCode(a)))

export const experience = load(
  import.meta.glob<Experience>(['./experience/*.ts', '!./experience/_*.ts'], { eager: true, import: 'default' }),
)

export const skills = load(
  import.meta.glob<SkillGroup>(['./skills/*.ts', '!./skills/_*.ts'], { eager: true, import: 'default' }),
)

/** The projects and jobs where a skill was used. */
export const usedIn = (skill: string) => ({
  projects: projects.filter((p) => p.builtWith.includes(skill) || p.skills?.includes(skill)),
  jobs: experience.filter((e) => e.tools?.includes(skill) || e.skills?.includes(skill)),
})

/** The PDF in content/resume, or undefined while the folder has none. */
export const resumeUrl = Object.values(
  import.meta.glob<string>('./resume/*.pdf', { eager: true, import: 'default', query: '?url' }),
)[0]

/** The web copies of the About me photo, smallest first. Made by `npm run photo`. */
export const portrait = Object.entries(
  import.meta.glob<string>('./photo/portrait-*.webp', { eager: true, import: 'default', query: '?url' }),
)
  .map(([path, url]) => ({ url, width: Number(path.match(/(\d+)\.webp$/)![1]) }))
  .sort((a, b) => a.width - b.width)
