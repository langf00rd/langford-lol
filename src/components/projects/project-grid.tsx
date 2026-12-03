import type { Project } from '@/content'
import { ProjectCard } from './project-card'

// The first project spans the full width; the rest sit two to a row.
export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2">
      {projects.map((project) => (
        <li key={project.title} className="md:first:col-span-2">
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  )
}
