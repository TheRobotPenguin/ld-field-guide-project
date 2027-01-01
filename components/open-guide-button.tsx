'use client'

import { track } from '@vercel/analytics'
import { ArrowUpRight } from 'lucide-react'
import { GUIDE_URL } from '@/lib/site'

export function OpenGuideButton() {
  return (
    <a
      href={GUIDE_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('Open Guide Clicked', { location: 'hero' })}
      className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      Open the L&amp;D Field Guide
      <ArrowUpRight className="size-5" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
