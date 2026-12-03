import type { Project } from '@/content'
import Image from 'next/image'
import { ProjectArrow, ProjectLink } from './project-link'

const mediaClass =
  'h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]'

function ProjectMedia({ project }: { project: Project }) {
  if (project.video) {
    return (
      <video
        src={project.video}
        poster={project.image.src}
        aria-label={project.title}
        autoPlay
        muted
        loop
        playsInline
        className={mediaClass}
      />
    )
  }

  return (
    <Image
      src={project.image.src}
      alt={project.title}
      width={project.image.width}
      height={project.image.height}
      sizes="(min-width: 768px) 960px, 100vw"
      className={mediaClass}
    />
  )
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <ProjectLink url={project.url} className="block">
      <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface">
        <ProjectMedia project={project} />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[15px] font-medium">{project.title}</h3>
          {project.description && (
            <p className="mt-0.5 text-sm text-muted">{project.description}</p>
          )}
        </div>
        <ProjectArrow url={project.url} className="mt-0.5" />
      </div>
    </ProjectLink>
  )
}
