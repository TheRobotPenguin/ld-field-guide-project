import { ImageResponse } from 'next/og'

export const alt =
  'L&D Field Guide — a practical reference library for workplace learning and performance, made by Jocelyn Jackson'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const GREEN = '#1d4a36'
const PAPER = '#fbfcfb'
const MINT = '#cfe0d6'

async function loadGoogleFont(family: string, weight: number, text: string) {
  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`
    const css = await (await fetch(cssUrl)).text()
    const fontUrl = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1]
    if (!fontUrl) return null
    const response = await fetch(fontUrl)
    return response.ok ? await response.arrayBuffer() : null
  } catch {
    return null
  }
}

const TITLE = 'L&D Field Guide'
const EYEBROW = 'A REFERENCE FOR WORKPLACE LEARNING AND PERFORMANCE'
const SUMMARY = '66 entries across seven topics, with practical examples, diagrams, and academic references.'
const BYLINE = 'Made by Jocelyn Jackson'

export default async function OpengraphImage() {
  const [serif, sans, sansMedium] = await Promise.all([
    loadGoogleFont('IBM+Plex+Serif', 600, TITLE),
    loadGoogleFont('IBM+Plex+Sans', 400, SUMMARY + BYLINE),
    loadGoogleFont('IBM+Plex+Sans', 600, EYEBROW),
  ])

  const fonts = [
    serif && { name: 'Plex Serif', data: serif, weight: 600 as const, style: 'normal' as const },
    sans && { name: 'Plex Sans', data: sans, weight: 400 as const, style: 'normal' as const },
    sansMedium && { name: 'Plex Sans', data: sansMedium, weight: 600 as const, style: 'normal' as const },
  ].filter((font) => font !== null && font !== undefined)

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: GREEN,
          color: PAPER,
          fontFamily: 'Plex Sans',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <svg
            width="56"
            height="56"
            viewBox="8 8 48 48"
            fill="none"
            stroke={PAPER}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M32 21c-4-3-9-4-16-4v26c7 0 12 1 16 4 4-3 9-4 16-4V17c-7 0-12 1-16 4z" />
            <path d="M32 21v26" />
          </svg>
          <div style={{ display: 'flex', fontSize: 22, fontWeight: 600, letterSpacing: 3, color: MINT }}>
            {EYEBROW}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div
            style={{
              display: 'flex',
              fontFamily: 'Plex Serif',
              fontSize: 120,
              fontWeight: 600,
              lineHeight: 1,
              letterSpacing: -2,
            }}
          >
            {TITLE}
          </div>
          <div style={{ display: 'flex', fontSize: 34, lineHeight: 1.4, maxWidth: 940, color: MINT }}>
            {SUMMARY}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            borderTop: `1px solid ${MINT}55`,
            paddingTop: 28,
            fontSize: 26,
          }}
        >
          {BYLINE}
        </div>
      </div>
    ),
    { ...size, fonts },
  )
}
