'use client'

import { type RefObject, useCallback, useEffect, useState } from 'react'

// Tracks and toggles a video's sound. Only one video on the page plays sound
// at a time: unmuting one mutes the rest. The state follows the video itself,
// so it stays right when another video mutes this one.
export function useVideoSound(ref: RefObject<HTMLVideoElement>) {
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const sync = () => setMuted(video.muted)
    sync()
    video.addEventListener('volumechange', sync)
    return () => video.removeEventListener('volumechange', sync)
  }, [ref])

  const toggle = useCallback(() => {
    const video = ref.current
    if (!video) return
    if (!video.muted) {
      video.muted = true
      return
    }
    document.querySelectorAll('video').forEach((other) => {
      if (other !== video) other.muted = true
    })
    video.muted = false
    void video.play()
  }, [ref])

  return { muted, toggle }
}
