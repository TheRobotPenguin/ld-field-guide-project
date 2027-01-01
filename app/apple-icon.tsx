import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#1d4a36',
        }}
      >
        <svg
          width="132"
          height="132"
          viewBox="8 8 48 48"
          fill="none"
          stroke="#fbfcfb"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M32 21c-4-3-9-4-16-4v26c7 0 12 1 16 4 4-3 9-4 16-4V17c-7 0-12 1-16 4z" />
          <path d="M32 21v26" />
        </svg>
      </div>
    ),
    size,
  )
}
