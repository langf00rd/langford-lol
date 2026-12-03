import type { Project } from '@/content'
import Image from 'next/image'
import { ProjectArrow, ProjectLink } from './project-link'

export function ProjectRow({ project }: { project: Project }) {
  return (
    <ProjectLink url={project.url} className="flex items-center gap-4 py-4">
      <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-line bg-surface">
        <Image
          src={project.image.src}
          alt=""
          width={128}
          height={96}
          className="h-full w-full object-cover object-top"
        />
      </div>
      <div className="min-w-0 flex-1">
        <h2 className="text-[15px] font-medium">{project.title}</h2>
        {project.description && (
          <p className="mt-0.5 text-sm text-muted">{project.description}</p>
        )}
      </div>
      <ProjectArrow url={project.url} />
    </ProjectLink>
  )
}
