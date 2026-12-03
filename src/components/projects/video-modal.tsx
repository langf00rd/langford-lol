'use client'

import type { Project } from '@/content'
import * as m from 'motion/react-m'
import { useCallback, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useVideoSound } from './use-video-sound'
import { SizeButton, SoundButton } from './video-buttons'

export type Playback = { time: number; muted: boolean }

// The card video and the modal video share this id, so Motion animates
// one into the other.
export const layoutId = (project: Project) => `video-${project.title}`

export const layoutTransition = {
  type: 'spring',
  duration: 0.5,
  bounce: 0.12
} as const

// The video, large and centered over a dimmed page. It starts where the card
// video was and hands its position back on close (Escape, backdrop or button).
export function VideoModal({
  project,
  start,
  onClose
}: {
  project: Project
  start: Playback
  onClose: (playback: Playback) => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const sound = useVideoSound(videoRef)
  const { width, height } = project.image

  const close = useCallback(() => {
    const video = videoRef.current
    onClose(video ? { time: video.currentTime, muted: video.muted } : start)
  }, [onClose, start])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.currentTime = start.time
    void video.play()
  }, [start])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      document.removeEventListener('keydown', onKey)
    }
  }, [close])

  return createPortal(
    <div
      role="dialog"
      aria-modal
      aria-label={`${project.title} video`}
      className="fixed inset-0 z-50 grid place-items-center p-4 md:p-10"
    >
      <m.div
        className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={close}
      />
      <m.div
        layoutId={layoutId(project)}
        transition={layoutTransition}
        className="relative w-full overflow-hidden bg-surface"
        style={{
          borderRadius: 16,
          aspectRatio: `${width} / ${height}`,
          maxWidth: `calc((100vh - 5rem) * ${width / height})`
        }}
      >
        <video
          ref={videoRef}
          src={project.video}
          poster={project.image.src}
          aria-label={project.title}
          muted={start.muted}
          loop
          playsInline
          className="h-full w-full object-cover"
        />
        <div className="absolute right-3 top-3 flex gap-1.5">
          <SoundButton
            muted={sound.muted}
            onClick={sound.toggle}
            title={project.title}
          />
          <SizeButton expanded onClick={close} title={project.title} />
        </div>
      </m.div>
    </div>,
    document.body
  )
}
