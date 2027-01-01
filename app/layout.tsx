import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Sans, IBM_Plex_Serif } from 'next/font/google'
import './globals.css'

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-sans',
})

const plexSerif = IBM_Plex_Serif({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-plex-serif',
})

export const metadata: Metadata = {
  title: 'L&D Field Guide — A practical reference for workplace learning',
  description:
    'A practical reference library for workplace learning and performance, with 66 entries across seven topics. Made by Jocelyn Jackson.',
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    title: 'L&D Field Guide',
    description:
      'A practical reference library for workplace learning and performance, with 66 entries across seven topics. Made by Jocelyn Jackson.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'L&D Field Guide',
    description:
      'A practical reference library for workplace learning and performance, with 66 entries across seven topics. Made by Jocelyn Jackson.',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#1d4a36' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1a15' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`bg-background ${plexSans.variable} ${plexSerif.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  )
}
