import type { Media, Project } from './types'

// Files live in public/projects. Most screenshots are 2000px wide.
const image = (name: string, height: number, width = 2000): Media => ({
  src: `/projects/${name}.webp`,
  width,
  height
})

// Listed in any order: projects with a video always come first.
const allProjects: Project[] = [
  {
    title: 'nox',
    description: 'dynamic island for android phones',
    featured: true,
    image: image('nox', 1126),
    video: '/projects/nox.mp4'
  },
  {
    title: 'omni widgets',
    description: 'sleek android widgets',
    featured: true,
    image: image('omniwidgets', 676, 1200),
    video: '/projects/omniwidgets.mp4'
  },
  {
    title: 'hotspot',
    description: 'traffic camera alerts for ghana',
    url: 'https://hotspottraffic.com',
    featured: true,
    image: image('hotspot', 676, 1200),
    video: '/projects/hotspot.mp4'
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
    image: image('grein', 676, 1200),
    video: '/projects/grein.mp4'
  }
]

// Stable sort, so projects keep their listed order within each group.
export const projects = [...allProjects].sort(
  (a, b) => Number(Boolean(b.video)) - Number(Boolean(a.video))
)

export const featuredProjects = projects.filter((p) => p.featured)
