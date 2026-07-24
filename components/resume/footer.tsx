'use client'

import { useApp } from '@/components/providers'

export function Footer() {
  const { t } = useApp()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-muted-foreground sm:flex-row sm:px-6">
        <p>
          © {year} Bruno Moreira de Assis. {t.footer.rights}
        </p>
        <p>{t.footer.madeWith}</p>
      </div>
    </footer>
  )
}
