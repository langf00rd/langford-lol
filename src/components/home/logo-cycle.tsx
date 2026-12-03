'use client'

import type { Logo } from '@/content'
import Image from 'next/image'
import { useEffect, useState } from 'react'

// An inline chip, sized to the surrounding text, that swaps logos on a loop.
// Stays on the first logo when the visitor prefers reduced motion.
export function LogoCycle({
  logos,
  interval = 1500
}: {
  logos: Logo[]
  interval?: number
}) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(
      () => setActive((i) => (i + 1) % logos.length),
      interval
    )
    return () => clearInterval(id)
  }, [logos.length, interval])

  const previous = (active - 1 + logos.length) % logos.length

  const position = (i: number) => {
    if (i === active) return 'translate-y-0 opacity-100'
    if (i === previous) return '-translate-y-full opacity-0'
    return 'translate-y-full opacity-0'
  }

  return (
    <span
      aria-hidden
      className="relative mx-[0.1em] inline-block h-[1.15em] w-[1.15em] overflow-hidden rounded-[0.3em] border border-line bg-surface align-[-0.24em]"
    >
      {logos.map((logo, i) => (
        <Image
          key={logo.name}
          src={logo.src}
          alt=""
          width={24}
          height={24}
          unoptimized
          className={`absolute inset-0 m-auto h-[0.6em] w-[0.6em] transition-all duration-500 ease-out ${position(i)}`}
        />
      ))}
    </span>
  )
}
