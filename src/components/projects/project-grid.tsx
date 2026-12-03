import { FadeIn } from '@/components/ui/fade-in'
import type { Project } from '@/content'
import { ProjectCard } from './project-card'

// The first project spans the full width; the rest sit two to a row.
// Cards fade in as they scroll into view, the right column a beat later.
export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2">
      {projects.map((project, i) => (
        <li key={project.title} className="md:first:col-span-2">
          <FadeIn delay={i > 0 && i % 2 === 0 ? 0.1 : 0}>
            <ProjectCard project={project} />
          </FadeIn>
        </li>
      ))}
    </ul>
  )
}
