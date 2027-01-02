import { GUIDE_URL, LINKEDIN_URL, PORTFOLIO_URL } from '@/lib/site'

const linkClass =
  'font-medium text-primary underline underline-offset-4 hover:no-underline'

export function SiteFooter() {
  return (
    <footer className="flex flex-col gap-4 border-t border-border py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
      <p>
        Built with v0, run from my own terminal - Made by{' '}
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Jocelyn Jackson
        </a>
      </p>
      <nav aria-label="Project links" className="flex flex-wrap gap-6">
        <a href={GUIDE_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Open the guide
        </a>
        <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Portfolio
        </a>
      </nav>
    </footer>
  )
}
