'use client'

import { Mail, Phone, MapPin } from 'lucide-react'
import { useApp } from '@/components/providers'
import { buttonVariants } from '@/components/ui/button'
import { contactInfo } from '@/lib/translations'

export function Contact() {
  const { t } = useApp()
  const c = t.contact

  const channels = [
    {
      icon: Mail,
      label: c.emailLabel,
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
    },
    {
      icon: Phone,
      label: c.phoneLabel,
      value: contactInfo.phone,
      href: `tel:${contactInfo.phoneHref}`,
    },
    {
      icon: MapPin,
      label: c.addressLabel,
      value: contactInfo.address,
      href: undefined,
    },
  ]

  return (
    <section id="contact" className="scroll-mt-24 border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/15 blur-3xl"
          />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {c.tag}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-balance sm:text-4xl">
              {c.heading}
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground">{c.subheading}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {channels.map((ch) => {
                const Icon = ch.icon
                const inner = (
                  <div className="flex items-start gap-3 rounded-xl border border-border bg-background p-4 transition-colors hover:border-primary/40">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">
                        {ch.label}
                      </p>
                      <p className="break-words font-medium">{ch.value}</p>
                    </div>
                  </div>
                )
                return ch.href ? (
                  <a key={ch.label} href={ch.href} className="block">
                    {inner}
                  </a>
                ) : (
                  <div key={ch.label}>{inner}</div>
                )
              })}
            </div>

            <div className="mt-8">
              <a
                href={`mailto:${contactInfo.email}`}
                className={`${buttonVariants({ size: 'lg' })} gap-2`}
              >
                <Mail className="h-4 w-4" />
                {c.getInTouch}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
