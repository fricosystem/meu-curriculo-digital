'use client'

import { useEffect, useRef, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { useApp } from '@/components/providers'

export function Skills() {
  const { t } = useApp()
  const s = t.skills
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="scroll-mt-24 border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {s.tag}
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance sm:text-4xl">
            {s.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{s.subheading}</p>
        </div>

        <div
          ref={ref}
          className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-4"
        >
          {s.items.map((skill, i) => (
            <div
              key={skill.name}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(16px)',
                transition: 'opacity 500ms ease-out, transform 500ms ease-out',
                transitionDelay: `${i * 70}ms`,
              }}
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-primary/70 transition-all duration-300 group-hover:h-1.5" />
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <span className="font-heading font-semibold leading-tight text-balance">
                  {skill.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
