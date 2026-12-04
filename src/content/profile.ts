import type { Link, Logo } from './types'

export const site = {
  url: 'https://langford.vercel.app',
  title: 'langford k. quarshie - senior ai-native product engineer'
}

// The AI logos cycle between these two halves of the intro.
const introLead = "i'm langford, a senior ai-native"
const introTail = 'product engineer.'

// The muted line ends on a highlighted word. On hover it grows into
// "humans + ai agents" and shows the note above it.
const mutedLead = '9+ years building products for'
const mutedHighlight = {
  word: 'humans',
  extra: '+ ai agents',
  note: '1+ years building for ai agents'
}

export const profile = {
  name: 'langford k. quarshie',
  role: 'senior ai-native product engineer',
  photo: '/profile.webp',
  introLead,
  introTail,
  intro: `${introLead} ${introTail}`,
  mutedLead,
  mutedHighlight,
  introMuted: `${mutedLead} ${mutedHighlight.word}`
}

export const aiTools: Logo[] = [
  { name: 'claude', src: '/logos/claude.svg' },
  { name: 'chatgpt', src: '/logos/chatgpt.svg' },
  { name: 'gemini', src: '/logos/gemini.svg' },
  { name: 'perplexity', src: '/logos/perplexity.svg' }
]

export const hire = {
  label: 'hire me',
  url: 'mailto:langfordquarshie21@gmail.com?subject=Reaching Out From Your Portfolio Website&body=I want to hire you for'
}

// /resume shows the PDF in a full-window frame.
export const resume = { url: '/resume', file: '/resume.pdf' }

export const socialLinks: Link[] = [
  { label: 'github', url: 'https://github.com/langf00rd' },
  { label: 'linkedin', url: 'https://linkedin.com/in/langf00rd' },
  { label: 'x', url: 'https://x.com/notybbok' }
]
