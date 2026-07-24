'use client'

import { Mail, Download, MapPin, Calendar, IdCard, Flag } from 'lucide-react'
import { useApp } from '@/components/providers'
import { buttonVariants } from '@/components/ui/button'
import { contactInfo } from '@/lib/translations'

export function Hero() {
  const { t } = useApp()
  const h = t.hero

  const infoRows = [
    { icon: Calendar, label: h.labels.age, value: h.values.age },
    { icon: MapPin, label: h.labels.location, value: h.values.location },
    { icon: IdCard, label: h.labels.license, value: h.values.license },
    { icon: Flag, label: h.labels.nationality, value: h.values.nationality },
  ]

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24">
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-primary/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 -left-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            {h.badge}
          </span>

          <h1 className="mt-6 font-heading text-4xl font-extrabold leading-tight text-balance sm:text-5xl lg:text-6xl">
            {h.greeting}{' '}
            <span className="text-primary">{h.name}</span>
          </h1>
          <p className="mt-3 font-heading text-2xl font-semibold text-muted-foreground text-balance sm:text-3xl">
            {h.title}
          </p>

          <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
            {h.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className={`${buttonVariants({ size: 'lg' })} gap-2`}>
              <Mail className="h-4 w-4" />
              {h.contactBtn}
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              className={`${buttonVariants({ size: 'lg', variant: 'outline' })} gap-2`}
            >
              <Download className="h-4 w-4" />
              {h.downloadBtn}
            </a>
          </div>
        </div>

        {/* Right visual: avatar + info terminal card */}
        <div className="relative mx-auto w-full max-w-md">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 mx-auto h-64 w-64 translate-y-6 rounded-full bg-primary/25 blur-2xl"
          />

          <div className="mx-auto mb-6 h-40 w-40 overflow-hidden rounded-full border-4 border-primary/30 shadow-xl sm:h-48 sm:w-48">
            <img
              src="/images/profile.jpg"
              alt={`${h.name} - ${h.title}`}
              className="h-full w-full object-cover object-[center_60%]"
            />
          </div>

          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xl">
            <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-destructive/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
              <span className="h-3 w-3 rounded-full bg-green-500/70" />
              <span className="ml-2 font-mono text-xs text-muted-foreground">
                {h.infoTitle}
              </span>
            </div>
            <div className="space-y-3 p-4 font-mono text-sm">
              {infoRows.map((row) => {
                const Icon = row.icon
                return (
                  <div key={row.label} className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{row.label}:</span>
                    <span className="font-semibold text-card-foreground">{row.value}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
