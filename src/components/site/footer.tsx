import { profile, socialLinks } from '@/content'

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-5xl px-6">
      <div className="flex flex-col gap-3 border-t border-line py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        {/* Name and role stack on mobile and share a line from sm up. */}
        <p>
          <span className="block sm:inline">{profile.name}</span>
          <span className="hidden sm:inline"> · </span>
          <span className="block sm:inline">{profile.role}</span>
        </p>
        <ul className="flex gap-5">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
