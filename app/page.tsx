import Link from "next/link"

import { EmployeesPanels } from "@/components/employees/employees-panels"
import { Panel } from "@/components/panel"
import { ThemeToggle } from "@/components/theme-toggle"

const links = [
  { href: "/login", title: "Iniciar sesión", description: "Tipo de cuenta, correo y contraseña.", meta: "Ir" },
  { href: "/actualizar-password", title: "Actualice su contraseña", description: "Primer inicio de sesión.", meta: "Ir" },
  { href: "/recuperar", title: "Recupere su contraseña", description: "Flujo de 3 pasos con código por correo.", meta: "Ir" },
  { href: "/empleados", title: "Paneles de sección", description: "El paso 5 de alta de empleados, solo con Panel.", meta: "Ir" },
  { href: "/validacion", title: "Estado de validación", description: "Anillo de avance y checklist de requisitos.", meta: "Ir" },
] as const

export default function HomePage() {
  return (
    <div className="min-h-svh bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-primary font-mono text-sm font-bold text-primary-foreground">
              a
            </span>
            <span className="text-[15px] font-semibold text-foreground">app-web</span>
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10 sm:px-6">
        <section className="flex flex-col gap-2">
          <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-brand uppercase">
            Demo · shadcn + tema propio
          </p>
          <h1 className="text-3xl font-extrabold tracking-[-0.02em] text-foreground">
            Componentes adaptados a nuestro estilo
          </h1>
          <p className="max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
            Button, Input y Label de shadcn ya resuelven sus colores desde el
            tema (primary, border, ring, field). Cambia el tema con el botón
            de arriba: ningún componente lleva clases <code className="font-mono">dark:</code> propias.
          </p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="block">
              <Panel title={link.title} description={link.description} meta={link.meta} className="h-full" />
            </Link>
          ))}
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-xl font-extrabold tracking-[-0.02em] text-foreground">
            Vista previa: paneles de sección
          </h2>
          <EmployeesPanels />
        </section>
      </main>
    </div>
  )
}
