import { PillLink } from '@/components/ui/pill-link'
import { hire, profile } from '@/content'
import Image from 'next/image'

export function Intro() {
  return (
    <section className="flex flex-col items-center pb-20 pt-12 text-center md:pb-24 md:pt-20">
      <div className="h-[118px] w-[118px] overflow-hidden rounded-full border border-line bg-surface">
        <Image
          src={profile.photo}
          alt={profile.name}
          width={236}
          height={236}
          priority
          className="h-full w-full origin-[50%_20%] scale-[1.3] object-cover grayscale"
        />
      </div>
      <h1 className="mt-8 max-w-[640px] text-[28px] leading-[1.3] tracking-heading md:text-[34px]">
        {profile.intro} <span className="text-muted">{profile.introMuted}</span>
      </h1>
      <div className="mt-8">
        <PillLink href={hire.url}>{hire.label}</PillLink>
      </div>
    </section>
  )
}
