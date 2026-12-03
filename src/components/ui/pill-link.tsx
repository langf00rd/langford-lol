import Link from 'next/link'

const variants = {
  dark: 'bg-ink text-white hover:bg-black',
  light: 'bg-surface text-ink hover:bg-[#ECECEA]'
}

const isExternal = (href: string) =>
  href.startsWith('http') || href.startsWith('mailto:')

export function PillLink(props: {
  href: string
  children: React.ReactNode
  variant?: keyof typeof variants
}) {
  const { href, children, variant = 'dark' } = props
  const external = isExternal(href)

  return (
    <Link
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className={`inline-flex h-11 items-center justify-center rounded-full px-6 text-[15px] font-medium transition-colors ${variants[variant]}`}
    >
      {children}
    </Link>
  )
}
