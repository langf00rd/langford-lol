import { ProjectRow } from '@/components/projects/project-row'
import { projects } from '@/content'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'projects' }

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 pb-24 pt-12 md:pt-20">
      <h1 className="text-center text-[28px] leading-[1.3] tracking-heading md:text-[34px]">
        things i&apos;ve built
      </h1>
      <p className="mt-3 text-center text-muted">
        products, client work, and side projects.
      </p>

      <div className="mt-14 flex justify-between border-b border-line pb-3 text-[13px] text-muted">
        <span>all projects</span>
        <span>{projects.length}</span>
      </div>
      <ul className="divide-y divide-line">
        {projects.map((project) => (
          <li key={project.title}>
            <ProjectRow project={project} />
          </li>
        ))}
      </ul>
    </div>
  )
}
