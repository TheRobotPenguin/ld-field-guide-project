import { ArrowUpRight } from 'lucide-react'
import { GUIDE_URL, LINKEDIN_URL } from '@/lib/site'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="flex flex-col gap-8 py-16 md:py-24">
      <p className="font-sans text-sm font-medium uppercase tracking-widest text-primary">
        A reference for workplace learning and performance
      </p>
      <h1
        id="hero-title"
        className="max-w-4xl font-serif text-4xl font-semibold leading-tight text-balance text-foreground md:text-6xl"
      >
        Find the right L&amp;D framework, then learn how to use it.
      </h1>
      <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl">
        A practical reference library with 66 entries across seven topics. Each entry explains
        the concept with practical examples, diagrams, and academic references.
      </p>
      <p className="max-w-2xl leading-relaxed text-pretty text-foreground">
        It gives learning and development practitioners one place to find the right framework,
        compare options, and study how to use them in workplace learning and performance work.
      </p>
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <a
          href={GUIDE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Open the L&amp;D Field Guide
          <ArrowUpRight className="size-5" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <p className="text-sm text-muted-foreground">
          Made by{' '}
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline underline-offset-4 hover:no-underline"
          >
            Jocelyn Jackson
          </a>
        </p>
      </div>
    </section>
  )
}
