import { profile } from '@/content'
import { ImageResponse } from 'next/og'

// The link preview for every page: name over role, black on white.
// Built once at deploy time.
export const alt = `${profile.name}, ${profile.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Inter, the site's font, subset to the characters drawn here. If Google
// Fonts can't be reached at build time, the image uses the default font.
async function loadInter(text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Inter:wght@500&text=${encodeURIComponent(text)}`
    ).then((res) => res.text())
    const url = css.match(
      /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/
    )?.[1]
    return url ? await fetch(url).then((res) => res.arrayBuffer()) : null
  } catch {
    return null
  }
}

export default async function OpengraphImage() {
  const inter = await loadInter(profile.name + profile.role)

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#FFFFFF',
        color: '#000000',
        fontFamily: inter ? 'Inter' : undefined,
        fontWeight: 500,
        letterSpacing: '-0.03em'
      }}
    >
      <div style={{ fontSize: 72 }}>{profile.name}</div>
      <div style={{ fontSize: 40, marginTop: 16 }}>{profile.role}</div>
    </div>,
    {
      ...size,
      fonts: inter ? [{ name: 'Inter', data: inter, weight: 500 }] : undefined
    }
  )
}
