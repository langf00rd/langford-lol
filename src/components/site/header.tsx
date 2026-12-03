import { profile, resumeUrl } from '@/content'
import Link from 'next/link'

const navLink =
  'rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:bg-surface hover:text-ink'

export function SiteHeader() {
  return (
    <header className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
      <Link href="/" className="text-[15px] font-medium">
        {profile.shortName}
      </Link>
      <nav className="-mr-3 flex items-center">
        <Link href="/projects" className={navLink}>
          projects
        </Link>
        <Link href={resumeUrl} target="_blank" className={navLink}>
          resume
        </Link>
      </nav>
    </header>
  )
}
