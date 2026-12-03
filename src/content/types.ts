export interface Media {
  src: string
  width: number
  height: number
}

export interface Project {
  title: string
  description?: string
  url?: string
  featured?: boolean
  // Still image: the card image, the video poster, and the /projects thumbnail
  image: Media
  video?: string
}

export interface Logo {
  name: string
  src: string
}

export interface Link {
  label: string
  url: string
}
