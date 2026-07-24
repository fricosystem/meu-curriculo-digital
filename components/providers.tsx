'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { translations, type Language, type Dictionary } from '@/lib/translations'

type Theme = 'light' | 'dark'

type AppContextValue = {
  theme: Theme
  toggleTheme: () => void
  lang: Language
  setLang: (lang: Language) => void
  toggleLang: () => void
  t: Dictionary
}

const AppContext = createContext<AppContextValue | null>(null)

export function Providers({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark')
  const [lang, setLangState] = useState<Language>('pt')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const storedTheme = localStorage.getItem('cv-theme') as Theme | null
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const initialTheme = storedTheme ?? (prefersDark ? 'dark' : 'light')
    setTheme(initialTheme)

    const storedLang = localStorage.getItem('cv-lang') as Language | null
    if (storedLang) setLangState(storedLang)

    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('cv-theme', theme)
  }, [theme, mounted])

  useEffect(() => {
    if (!mounted) return
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    localStorage.setItem('cv-lang', lang)
  }, [lang, mounted])

  const toggleTheme = useCallback(
    () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
    [],
  )

  const setLang = useCallback((next: Language) => setLangState(next), [])
  const toggleLang = useCallback(
    () => setLangState((prev) => (prev === 'pt' ? 'en' : 'pt')),
    [],
  )

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        lang,
        setLang,
        toggleLang,
        t: translations[lang],
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within Providers')
  return ctx
}
