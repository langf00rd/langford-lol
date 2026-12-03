'use client'

import * as m from 'motion/react-m'

const ease = [0.22, 1, 0.36, 1] as const

// Fades and lifts its content into place the first time it scrolls into view.
// Content that starts on screen animates on page load.
export function FadeIn({
  children,
  delay = 0,
  className
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </m.div>
  )
}
