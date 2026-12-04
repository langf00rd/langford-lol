import { FadeIn } from '@/components/ui/fade-in'
import { PillLink } from '@/components/ui/pill-link'
import { aiTools, hire, profile, resume } from '@/content'
import Image from 'next/image'
import { HighlightNote } from './highlight-note'
import { LogoCycle } from './logo-cycle'

// Photo, headline and buttons arrive one after another on page load.
const stagger = 0.1

export function Intro() {
  return (
    <section className="flex flex-col items-center pb-20 pt-20 text-center md:pb-24 md:pt-32">
      <FadeIn className="h-[118px] w-[118px] overflow-hidden rounded-full border border-line bg-surface">
        <Image
          src={profile.photo}
          alt={profile.name}
          width={236}
          height={236}
          priority
          className="h-full w-full origin-[50%_20%] scale-[1.3] object-cover grayscale"
        />
      </FadeIn>
      <FadeIn delay={stagger} className="mt-8 max-w-[640px]">
        <h1 className="text-[28px] leading-[1.3] tracking-heading md:text-[34px]">
          {profile.introLead} <LogoCycle logos={aiTools} /> {profile.introTail}{' '}
          <span className="text-muted">
            {profile.mutedLead}{' '}
            <HighlightNote
              word={profile.mutedHighlight.word}
              extra={profile.mutedHighlight.extra}
              note={profile.mutedHighlight.note}
            />
          </span>
        </h1>
      </FadeIn>
      <FadeIn
        delay={stagger * 2}
        className="mt-8 flex flex-wrap justify-center gap-2"
      >
        <PillLink href={hire.url}>{hire.label}</PillLink>
        <PillLink href="/projects" variant="light">
          projects
        </PillLink>
        <PillLink href={resume.url} variant="light">
          resume
        </PillLink>
      </FadeIn>
    </section>
  )
}
