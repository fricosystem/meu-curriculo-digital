'use client'

import { Briefcase, MapPin, Check } from 'lucide-react'
import { useApp } from '@/components/providers'

export function Experience() {
  const { t } = useApp()
  const e = t.experience

  return (
    <section id="experience" className="scroll-mt-24 border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {e.tag}
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance sm:text-4xl">
            {e.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{e.subheading}</p>
        </div>

        <div className="relative mt-12">
          {/* vertical line */}
          <div
            aria-hidden
            className="absolute left-4 top-2 bottom-2 w-px bg-border sm:left-1/2"
          />

          <div className="space-y-8">
            {e.items.map((item, i) => (
              <div
                key={`${item.company}-${i}`}
                className={`relative pl-12 sm:w-1/2 sm:pl-0 ${
                  i % 2 === 0
                    ? 'sm:ml-auto sm:pl-12'
                    : 'sm:mr-auto sm:pr-12 sm:text-right'
                }`}
              >
                {/* dot */}
                <span
                  className={`absolute top-4 flex h-8 w-8 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground left-0 sm:left-auto ${
                    i % 2 === 0 ? 'sm:-left-4' : 'sm:-right-4'
                  }`}
                >
                  <Briefcase className="h-4 w-4" />
                </span>

                <div className="rounded-xl border border-border bg-card p-5 text-left transition-colors hover:border-primary/40">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                      {item.period}
                    </span>
                    {item.current && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-500/15 px-2.5 py-0.5 text-xs font-semibold text-green-600 dark:text-green-400">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" />
                        {e.currentBadge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-heading text-lg font-bold">{item.role}</h3>
                  <p className="text-sm font-medium text-primary">{item.company}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    {item.location}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {item.tasks.map((task) => (
                      <li key={task} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
