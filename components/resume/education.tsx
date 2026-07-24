'use client'

import { GraduationCap, CalendarDays, BadgeCheck } from 'lucide-react'
import { useApp } from '@/components/providers'

export function Education() {
  const { t } = useApp()
  const ed = t.education

  return (
    <section id="education" className="scroll-mt-24 border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {ed.tag}
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance sm:text-4xl">
            {ed.heading}
          </h2>
        </div>

        <div className="mt-10 rounded-xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <GraduationCap className="h-7 w-7" />
            </span>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-heading text-xl font-bold">{ed.course}</h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {ed.status}
                </span>
              </div>
              <p className="mt-1 text-muted-foreground">
                {ed.degree} — {ed.institution}
              </p>
              <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
                <CalendarDays className="h-4 w-4 text-primary" />
                {ed.period}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
