import { AccessSection } from '@/components/access-section'
import { Hero } from '@/components/hero'
import { InsideGuide } from '@/components/inside-guide'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6">
      <main className="flex flex-col">
        <Hero />
        <InsideGuide />
        <AccessSection />
      </main>
      <SiteFooter />
    </div>
  )
}
