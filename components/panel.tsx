import type { ComponentPropsWithoutRef, ReactNode } from "react"

import { cn } from "@/lib/utils"

/**
 * Superficie base de las secciones anchas. Todo es prop: el contenido va
 * por `children` y el encabezado se arma con title / description / meta /
 * actions. `meta` es el texto de la derecha ("0 EMPLEADOS"); `actions`
 * es cualquier botón o enlace que vaya a la derecha del encabezado.
 *
 * Sin valores hex ni variantes dark: el color sale de los tokens del
 * tema (bg-card, border, muted-foreground...) y cambia solo en light/dark.
 */
export const panelClassName =
  "rounded-2xl border border-border bg-card text-card-foreground shadow-sm"

type PanelProps = Omit<ComponentPropsWithoutRef<"section">, "title"> & {
  /** Eyebrow pequeño sobre el título ("PASO 5 DE 5"). */
  eyebrow?: ReactNode
  /** Título de la sección. Acepta nodos, p. ej. <>Dé de alta a sus <span className="text-brand">empleados</span></>. */
  title?: ReactNode
  titleAs?: "h2" | "h3" | "h4"
  /** Subtítulo bajo el título, en texto secundario. */
  description?: ReactNode
  /** Texto/badge a la derecha del título, p. ej. "0 empleados". Se renderiza en mono y mayúsculas. */
  meta?: ReactNode
  /** Botón/enlace a la derecha del encabezado. Puede coexistir con `meta`. */
  actions?: ReactNode
  /** Contenido del panel (dropzone, empty state, tabla...). */
  children?: ReactNode
  /** Pie separado por una línea, dentro del padding del panel. */
  footer?: ReactNode
  /** Clases del contenedor de `children`. */
  contentClassName?: string
  /** Clases del encabezado completo. */
  headerClassName?: string
}

export function Panel({
  eyebrow,
  title,
  titleAs: TitleTag = "h2",
  description,
  meta,
  actions,
  children,
  footer,
  className,
  contentClassName,
  headerClassName,
  ...props
}: PanelProps) {
  const hasHeader = Boolean(eyebrow || title || description || meta || actions)

  return (
    <section {...props} className={cn(panelClassName, "p-5 sm:p-6", className)}>
      {hasHeader && (
        <div
          className={cn(
            "flex flex-wrap items-start justify-between gap-x-4 gap-y-2",
            headerClassName,
          )}
        >
          <div className="min-w-0 flex-1">
            {eyebrow ? (
              <p className="mb-1.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-brand uppercase">
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <TitleTag className="text-[15px] leading-snug font-semibold text-foreground">
                {title}
              </TitleTag>
            ) : null}
            {description ? (
              <p className="mt-1 max-w-3xl text-sm text-muted-foreground">
                {description}
              </p>
            ) : null}
          </div>

          {meta || actions ? (
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {meta ? (
                <p className="pt-0.5 font-mono text-[11px] font-medium tracking-[0.08em] text-muted-foreground uppercase">
                  {meta}
                </p>
              ) : null}
              {actions}
            </div>
          ) : null}
        </div>
      )}

      {children ? (
        <div className={cn(hasHeader && "mt-5", contentClassName)}>{children}</div>
      ) : null}

      {footer ? (
        <div className="mt-5 border-t border-border pt-4">{footer}</div>
      ) : null}
    </section>
  )
}

/**
 * Encabezado de página de un paso (eyebrow + título grande + bajada),
 * el que va arriba de los paneles. El título admite nodos para pintar
 * una palabra con el color de marca.
 */
export function StepHeader({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {eyebrow ? (
        <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-brand uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="text-2xl font-extrabold tracking-[-0.02em] text-foreground sm:text-[28px]">
        {title}
      </h1>
      {description ? (
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          {description}
        </p>
      ) : null}
    </div>
  )
}

type EmptyStateProps = {
  /** Ícono ya renderizado, p. ej. <Users className="size-5" />. */
  icon?: ReactNode
  title: ReactNode
  description?: ReactNode
  /** Acción opcional bajo la descripción (botón "Seleccionar archivo"...). */
  children?: ReactNode
  tone?: "brand" | "muted" | "success" | "warning"
  className?: string
  titleClassName?: string
}

const emptyStateTones = {
  brand: "bg-brand-soft text-brand-soft-foreground",
  muted: "bg-muted text-muted-foreground",
  success: "bg-success-soft text-success-soft-foreground",
  warning: "bg-warning-soft text-warning-soft-foreground",
} as const

/**
 * Área punteada interior de un panel: dropzone vacía, "aún no hay
 * empleados...", etc. El fondo `bg-background` hace el contraste
 * "hundido" contra la card en ambos temas.
 */
export function EmptyState({
  icon: Icon,
  title,
  description,
  children,
  tone = "brand",
  className,
  titleClassName,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-1.5 rounded-xl border border-dashed border-border bg-background px-6 py-10 text-center",
        className,
      )}
    >
      {Icon ? (
        <div
          className={cn(
            "mb-2 grid size-11 place-items-center rounded-xl",
            emptyStateTones[tone],
          )}
        >
          {Icon}
        </div>
      ) : null}
      <p className={cn("text-sm font-semibold text-foreground", titleClassName)}>
        {title}
      </p>
      {description ? (
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
      {children ? (
        <div className="mt-3 flex flex-col items-center gap-3">{children}</div>
      ) : null}
    </div>
  )
}
