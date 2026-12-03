'use client'

import { domMax, LazyMotion, MotionConfig } from 'motion/react'

// Loads only the animation features the site uses: fades, plus the layout
// animation that grows a project video into its modal.
// Visitors who ask for reduced motion get fades without movement.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}
