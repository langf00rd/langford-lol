import { SiteFooter } from '@/components/site/footer'
import { MotionProvider } from '@/components/site/motion-provider'
import { profile, site } from '@/content'
import { Analytics } from '@vercel/analytics/react'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s - ${profile.name}` },
  description: `${profile.intro} ${profile.introMuted}`,
  openGraph: {
    images: [
      {
        url: `/api/og?title=${encodeURIComponent(site.title)}`,
        width: 1200,
        height: 630,
        alt: profile.name
      }
    ]
  }
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <Analytics />
        <MotionProvider>
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  )
}
