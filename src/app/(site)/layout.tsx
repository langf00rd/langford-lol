import { SiteFooter } from '@/components/site/footer'
import { MotionProvider } from '@/components/site/motion-provider'

// Pages with the footer and animations. /resume sits outside this group,
// so its PDF can fill the whole window.
export default function SiteLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col">
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </div>
    </MotionProvider>
  )
}
