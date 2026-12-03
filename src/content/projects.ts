import type { Media, Project } from './types'

// Files live in public/projects. Most screenshots are 2000px wide.
const image = (name: string, height: number, width = 2000): Media => ({
  src: `/projects/${name}.webp`,
  width,
  height
})

export const projects: Project[] = [
  {
    title: 'nox',
    description: 'dynamic island for android phones',
    featured: true,
    image: image('nox', 1126),
    video: '/projects/nox.mp4'
  },
  {
    title: 'hotspot',
    description: 'traffic camera alerts for ghana',
    url: 'https://hotspottraffic.com',
    featured: true,
    image: image('hotspot', 1000)
  },
  {
    title: 'prework',
    description: 'contracts and payments for client work',
    url: 'https://prework.space',
    featured: true,
    image: image('prework', 1080, 1920)
  },
  {
    title: 'fairsay',
    description: 'reviews and discovery for software products',
    url: 'https://fairsay.app',
    featured: true,
    image: image('fairsay', 1042)
  },
  {
    title: 'grein',
    description: 'an infinite canvas for ideas, with ai',
    url: 'https://grein.studio',
    featured: true,
    image: image('grein', 628, 1200)
  }
]

export const featuredProjects = projects.filter((p) => p.featured)
