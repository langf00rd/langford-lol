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
  // The preview image itself comes from app/opengraph-image.tsx.
  twitter: { card: 'summary_large_image' }
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <Analytics />
        {children}
      </body>
    </html>
  )
}
