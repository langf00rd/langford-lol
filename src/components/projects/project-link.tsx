import { ArrowUpRight } from 'lucide-react'

// An external link when the project has a URL, a plain block otherwise.
export function ProjectLink(props: {
  url?: string
  className: string
  children: React.ReactNode
}) {
  if (!props.url) return <div className={props.className}>{props.children}</div>

  return (
    <a
      href={props.url}
      target="_blank"
      rel="noreferrer"
      className={`group ${props.className}`}
    >
      {props.children}
    </a>
  )
}

export function ProjectArrow(props: { url?: string; className?: string }) {
  if (!props.url) return null

  return (
    <ArrowUpRight
      size={16}
      className={`shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${props.className ?? ''}`}
    />
  )
}
