import { Maximize2, Minimize2, Volume2, VolumeX } from 'lucide-react'

// Small frosted buttons that sit over a video.
function VideoButton(props: {
  label: string
  onClick: () => void
  autoFocus?: boolean
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={props.onClick}
      aria-label={props.label}
      autoFocus={props.autoFocus}
      className="grid h-8 w-8 place-items-center rounded-full bg-black/20 text-white ring-1 ring-inset ring-white/20 backdrop-blur-md transition-colors hover:bg-black/30"
    >
      {props.children}
    </button>
  )
}

export function SoundButton(props: {
  muted: boolean
  onClick: () => void
  title: string
}) {
  const Icon = props.muted ? VolumeX : Volume2
  return (
    <VideoButton
      label={`${props.muted ? 'unmute' : 'mute'} ${props.title} video`}
      onClick={props.onClick}
    >
      <Icon size={16} aria-hidden />
    </VideoButton>
  )
}

export function SizeButton(props: {
  expanded: boolean
  onClick: () => void
  title: string
}) {
  const Icon = props.expanded ? Minimize2 : Maximize2
  return (
    <VideoButton
      label={`${props.expanded ? 'close' : 'expand'} ${props.title} video`}
      onClick={props.onClick}
      autoFocus={props.expanded}
    >
      <Icon size={15} aria-hidden />
    </VideoButton>
  )
}
