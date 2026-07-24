'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun, Menu, X, Terminal } from 'lucide-react'
import { useApp } from '@/components/providers'
import { buttonVariants } from '@/components/ui/button'

const sections = ['home', 'about', 'skills', 'experience', 'education', 'contact'] as const

export function Navbar() {
  const { theme, toggleTheme, lang, toggleLang, t } = useApp()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLabels: Record<(typeof sections)[number], string> = {
    home: t.nav.home,
    about: t.nav.about,
    skills: t.nav.skills,
    experience: t.nav.experience,
    education: t.nav.education,
    contact: t.nav.contact,
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-border bg-background/80 backdrop-blur-lg'
          : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#home" className="flex items-center gap-2 font-heading text-lg font-bold">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Terminal className="h-5 w-5" />
          </span>
          <span>Bruno Moreira<span className="text-primary">.</span>Assis</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {sections.map((s) => (
            <a
              key={s}
              href={`#${s}`}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {navLabels[s]}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            aria-label="Alternar idioma / Switch language"
            className="flex h-9 items-center justify-center rounded-md border border-border px-3 text-xs font-semibold uppercase transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            {lang === 'pt' ? 'PT' : 'EN'}
          </button>
          <button
            onClick={toggleTheme}
            aria-label="Alternar tema / Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-border transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <a href="#contact" className={`${buttonVariants({ size: 'lg' })} hidden sm:inline-flex`}>
            {t.nav.hireMe}
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-border lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border bg-background/95 backdrop-blur-lg lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-4 py-2 sm:px-6">
            {sections.map((s) => (
              <a
                key={s}
                href={`#${s}`}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                {navLabels[s]}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
