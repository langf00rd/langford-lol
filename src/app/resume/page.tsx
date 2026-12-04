import { profile, resume } from '@/content'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'resume' }

// The resume PDF, shown in the browser's own PDF viewer across the whole window.
export default function ResumePage() {
  return (
    <iframe
      src={resume.file}
      title={`${profile.name} resume`}
      className="block h-[100dvh] w-full border-0"
    />
  )
}
