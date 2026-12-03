import type { Project } from '@/content'
import Image from 'next/image'
import { ProjectArrow, ProjectLink } from './project-link'
import { CardVideo, VideoCard } from './video-card'

const frameClass =
  'aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface'

const mediaClass =
  'h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]'

export function ProjectCard({ project }: { project: Project }) {
  const card = (
    <ProjectLink url={project.url} className="block">
      {project.video ? (
        <CardVideo className={frameClass} videoClassName={mediaClass} />
      ) : (
        <div className={frameClass}>
          <Image
            src={project.image.src}
            alt={project.title}
            width={project.image.width}
            height={project.image.height}
            sizes="(min-width: 768px) 960px, 100vw"
            className={mediaClass}
          />
        </div>
      )}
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

  return project.video ? <VideoCard project={project}>{card}</VideoCard> : card
}
