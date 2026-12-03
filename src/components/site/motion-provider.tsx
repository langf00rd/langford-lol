'use client'

import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'

// Loads only the animation features the site uses, keeping the bundle small.
// Visitors who ask for reduced motion get fades without movement.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}
