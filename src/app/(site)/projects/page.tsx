import { ProjectRow } from '@/components/projects/project-row'
import { FadeIn } from '@/components/ui/fade-in'
import { projects } from '@/content'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'projects' }

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 pb-24 pt-10 md:pt-16">
      <Link
        href="/"
        className="text-sm text-muted transition-colors hover:text-ink"
      >
        ← home
      </Link>
      <FadeIn className="mt-10 text-center">
        <h1 className="text-[28px] leading-[1.3] tracking-heading md:text-[34px]">
          things i&apos;ve built
        </h1>
        <p className="mt-3 text-muted">
          products, client work, and side projects.
        </p>
      </FadeIn>

      <FadeIn
        delay={0.1}
        className="mt-14 flex justify-between border-b border-line pb-3 text-[13px] text-muted"
      >
        <span>all projects</span>
        <span>{projects.length}</span>
      </FadeIn>
      {/* Rows follow the heading, one after another. */}
      <ul className="divide-y divide-line">
        {projects.map((project, i) => (
          <li key={project.title}>
            <FadeIn delay={0.15 + i * 0.05}>
              <ProjectRow project={project} />
            </FadeIn>
          </li>
        ))}
      </ul>
    </div>
  )
}
