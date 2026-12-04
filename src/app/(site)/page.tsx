import { Intro } from '@/components/home/intro'
import { ProjectGrid } from '@/components/projects/project-grid'
import { PillLink } from '@/components/ui/pill-link'
import { featuredProjects, projects } from '@/content'

export default function Home() {
  const hasMore = projects.length > featuredProjects.length

  return (
    <div className="mx-auto max-w-5xl px-6">
      <Intro />
      <section aria-label="Selected projects" className="pb-20">
        <ProjectGrid projects={featuredProjects} />
        {hasMore && (
          <div className="mt-16 flex justify-center">
            <PillLink href="/projects" variant="light">
              see all {projects.length} projects
            </PillLink>
          </div>
        )}
      </section>
    </div>
  )
}
