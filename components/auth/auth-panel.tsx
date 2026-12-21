import type { ReactNode } from "react"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

import { cn } from "@/lib/utils"

const backLinkClassName =
  "inline-flex w-fit items-center gap-1 rounded-lg border border-border bg-muted/60 px-3.5 py-2 text-[13px] font-semibold text-muted-foreground shadow-xs transition-colors hover:bg-accent hover:text-foreground"

/**
 * Píldora "‹ Volver..." de las pantallas de acceso. Con `href` navega;
 * sin `href`, actúa como botón (p. ej. "Cambiar correo" en el paso 2).
 */
export function BackLink({
  href,
  onClick,
  children,
}: {
  href?: string
  onClick?: () => void
  children: ReactNode
}) {
  const content = (
    <>
      <ChevronLeft className="size-4" aria-hidden="true" />
      {children}
    </>
  )

  if (href) {
    return (
      <Link href={href} className={backLinkClassName}>
        {content}
      </Link>
    )
  }
  return (
    <button type="button" onClick={onClick} className={backLinkClassName}>
      {content}
    </button>
  )
}

type AuthPanelProps = {
  /** Píldora de regreso, p. ej. <BackLink href="/">Volver al sitio</BackLink>. */
  back?: ReactNode
  /** Contenido entre el botón volver y el título (en login: el tipo de cuenta). */
  aboveTitle?: ReactNode
  /** Ícono sobre el título (pantalla de éxito). */
  icon?: ReactNode
  /** Eyebrow tipo "Paso 1 de 3". */
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode
  /** Formulario y textos intermedios. */
  children?: ReactNode
  /** Fila de enlaces al pie ("¿Olvidó su contraseña?" / "¿Necesita soporte?"). */
  footer?: ReactNode
  className?: string
  contentClassName?: string
}

/**
 * Columna de las pantallas de acceso. Es agnóstica al layout: va dentro
 * de la columna derecha del split (bg-card / bg-background según el tema).
 * Todo el texto sale de tokens, así que light y dark vienen gratis.
 */
export function AuthPanel({
  back,
  aboveTitle,
  icon,
  eyebrow,
  title,
  description,
  children,
  footer,
  className,
  contentClassName,
}: AuthPanelProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-1 flex-col justify-center p-6 sm:p-11",
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-[540px] flex-col gap-3.5">
        {back ? <div className="mb-1.5">{back}</div> : null}
        {aboveTitle}

        {icon ? <div className="mb-1">{icon}</div> : null}
        <div className="flex flex-col gap-2">
          {eyebrow ? (
            <p className="text-sm font-semibold text-muted-foreground">{eyebrow}</p>
          ) : null}
          <h1 className="text-[26px] leading-[1.15] font-extrabold tracking-[-0.02em] text-foreground">
            {title}
          </h1>
          {description ? (
            <p className="leading-relaxed text-muted-foreground">{description}</p>
          ) : null}
        </div>

        <div className={cn("flex flex-col gap-3.5", contentClassName)}>
          {children}
        </div>

        {footer ? (
          <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  )
}
