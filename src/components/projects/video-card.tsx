'use client'

import type { Project } from '@/content'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import {
  createContext,
  type RefObject,
  useContext,
  useRef,
  useState
} from 'react'
import { useVideoSound } from './use-video-sound'
import { SizeButton, SoundButton } from './video-buttons'
import {
  layoutId,
  layoutTransition,
  type Playback,
  VideoModal
} from './video-modal'

const CardContext = createContext<{
  project: Project
  videoRef: RefObject<HTMLVideoElement>
} | null>(null)

// Wraps a project card that has a video: adds the sound and expand buttons
// over the video, and opens the video in a modal that grows out of the card.
export function VideoCard({
  project,
  children
}: {
  project: Project
  children: React.ReactNode
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const actionsRef = useRef<HTMLDivElement>(null)
  const sound = useVideoSound(videoRef)
  // Where the card video was when the modal opened; null while closed.
  const [opened, setOpened] = useState<Playback | null>(null)

  const expand = () => {
    const video = videoRef.current
    if (!video) return
    setOpened({ time: video.currentTime, muted: video.muted })
    video.muted = true
    video.pause()
  }

  // The card picks up where the modal left off, and keyboard focus
  // returns to the expand button.
  const collapse = (playback: Playback) => {
    const video = videoRef.current
    if (video) {
      video.currentTime = playback.time
      video.muted = playback.muted
      void video.play()
    }
    setOpened(null)
    actionsRef.current?.querySelector<HTMLElement>('button:last-child')?.focus()
  }

  // On devices that can hover, the buttons show on hover or keyboard focus.
  // They stay visible while the video plays sound.
  const reveal = sound.muted
    ? 'can-hover:opacity-0 can-hover:group-hover/card:opacity-100 can-hover:[&:has(:focus-visible)]:opacity-100'
    : ''

  return (
    <CardContext.Provider value={{ project, videoRef }}>
      <div className="group/card relative">
        {children}
        <div
          ref={actionsRef}
          className={`absolute right-3 top-3 z-10 flex gap-1.5 transition-opacity duration-200 ${reveal}`}
        >
          <SoundButton
            muted={sound.muted}
            onClick={sound.toggle}
            title={project.title}
          />
          <SizeButton expanded={false} onClick={expand} title={project.title} />
        </div>
      </div>
      <AnimatePresence>
        {opened && (
          <VideoModal project={project} start={opened} onClose={collapse} />
        )}
      </AnimatePresence>
    </CardContext.Provider>
  )
}

// The card's video. It lives inside the card link, so it reads the shared
// video ref from VideoCard rather than taking it as a prop.
export function CardVideo({
  className,
  videoClassName
}: {
  className: string
  videoClassName: string
}) {
  const card = useContext(CardContext)
  if (!card) throw new Error('CardVideo must be inside VideoCard')
  const { project, videoRef } = card

  return (
    <m.div
      layoutId={layoutId(project)}
      transition={layoutTransition}
      className={className}
      style={{ borderRadius: 16 }}
    >
      <video
        ref={videoRef}
        src={project.video}
        poster={project.image.src}
        aria-label={project.title}
        autoPlay
        muted
        loop
        playsInline
        className={videoClassName}
      />
    </m.div>
  )
}
