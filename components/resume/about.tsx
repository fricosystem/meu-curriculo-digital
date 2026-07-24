'use client'

import { ArrowRight, Briefcase, Building2, Layers, ShieldCheck } from 'lucide-react'
import { useApp } from '@/components/providers'
import { buttonVariants } from '@/components/ui/button'

const statIcons = [Briefcase, Building2, Layers, ShieldCheck]

export function About() {
  const { t } = useApp()
  const a = t.about

  return (
    <section id="about" className="scroll-mt-24 border-t border-border py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {a.tag}
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-balance sm:text-4xl">
            {a.heading}
          </h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">{a.objective}</p>
          <a
            href="#experience"
            className={`${buttonVariants({ size: 'lg', variant: 'outline' })} mt-8 gap-2`}
          >
            {a.learnMore}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          {a.stats.map((stat, i) => {
            const Icon = statIcons[i % statIcons.length]
            return (
              <div
                key={stat.label}
                className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40 sm:p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-4 font-heading text-3xl font-extrabold sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
