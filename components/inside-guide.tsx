import { TOPICS } from '@/lib/site'

export function InsideGuide() {
  return (
    <section
      aria-labelledby="inside-title"
      className="grid gap-8 border-t border-border py-16 md:grid-cols-3 md:gap-12"
    >
      <div className="flex flex-col gap-3">
        <h2 id="inside-title" className="font-serif text-3xl font-semibold text-foreground">
          Inside the guide
        </h2>
        <p className="leading-relaxed text-muted-foreground">
          66 entries, organized into seven topics.
        </p>
      </div>
      <ul className="flex flex-col md:col-span-2">
        {TOPICS.map((topic) => (
          <li
            key={topic}
            className="flex items-center gap-4 border-b border-border py-4 text-lg text-foreground first:pt-0"
          >
            <span className="size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            {topic}
          </li>
        ))}
      </ul>
    </section>
  )
}
