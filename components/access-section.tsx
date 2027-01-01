import { BookOpen, UserRound } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { PUBLIC_FEATURES, STUDY_FEATURES } from '@/lib/site'

type AccessCardProps = {
  icon: LucideIcon
  title: string
  description: string
  items: string[]
  emphasized?: boolean
}

function AccessCard({ icon: Icon, title, description, items, emphasized }: AccessCardProps) {
  return (
    <article
      className={
        emphasized
          ? 'flex flex-col gap-5 rounded-lg bg-primary p-8 text-primary-foreground'
          : 'flex flex-col gap-5 rounded-lg border border-border bg-card p-8 text-card-foreground'
      }
    >
      <Icon className="size-6" aria-hidden="true" />
      <div className="flex flex-col gap-2">
        <h3 className="font-serif text-2xl font-semibold">{title}</h3>
        <p className={emphasized ? 'leading-relaxed opacity-85' : 'leading-relaxed text-muted-foreground'}>
          {description}
        </p>
      </div>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item}
            className={
              emphasized
                ? 'rounded-full border border-primary-foreground/30 px-3 py-1 text-sm'
                : 'rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground'
            }
          >
            {item}
          </li>
        ))}
      </ul>
    </article>
  )
}

export function AccessSection() {
  return (
    <section aria-labelledby="access-title" className="flex flex-col gap-8 border-t border-border py-16">
      <h2 id="access-title" className="font-serif text-3xl font-semibold text-foreground">
        Open to everyone, with a space to study
      </h2>
      <div className="grid gap-6 md:grid-cols-2">
        <AccessCard
          icon={BookOpen}
          title="Public library"
          description="No account is needed. Everything here is open to anyone."
          items={PUBLIC_FEATURES}
        />
        <AccessCard
          icon={UserRound}
          title="Signed-in study space"
          description="Sign in to save your work as you study."
          items={STUDY_FEATURES}
          emphasized
        />
      </div>
    </section>
  )
}
