import type { ReactNode } from "react"

import { ThemeToggle } from "@/components/theme-toggle"

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh bg-background">
      <aside className="sticky top-0 hidden h-svh w-[400px] shrink-0 flex-col justify-between border-r border-border bg-brand-soft p-10 lg:flex">
        <div className="flex items-center gap-3">
          <div className="grid size-10 place-items-center rounded-xl bg-primary font-mono text-sm font-bold text-primary-foreground">
            a
          </div>
          <span className="text-[15px] font-semibold text-foreground">app-web</span>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-2xl leading-tight font-extrabold tracking-[-0.02em] text-foreground">
            Acceso seguro a tu cuenta
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Inicia sesión, recupera tu contraseña o regístrate desde aquí.
            Este panel lateral es un placeholder: reemplázalo por el bloque
            de marca de tu layout definitivo.
          </p>
          <div>
            <ThemeToggle />
          </div>
        </div>
      </aside>

      {children}
    </div>
  )
}
