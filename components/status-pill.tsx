import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export type StatusPillTone =
  | "neutral"
  | "success"
  | "warning"
  | "brand"
  | "destructive"

const toneClasses: Record<StatusPillTone, string> = {
  neutral: "bg-muted text-muted-foreground",
  success: "bg-success-soft text-success-soft-foreground",
  warning: "bg-warning-soft text-warning-soft-foreground",
  brand: "bg-brand-soft text-brand-soft-foreground",
  destructive: "bg-destructive/10 text-destructive",
}

/**
 * Pastilla de estatus en mono/mayúsculas ("LISTO", "SIN MEDIO DE CONTACTO",
 * "PAGO EN REVISIÓN"...). El tono sale de los tokens soft del tema.
 */
export function StatusPill({
  tone = "neutral",
  dot = false,
  className,
  children,
}: {
  tone?: StatusPillTone
  dot?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.08em] whitespace-nowrap uppercase",
        toneClasses[tone],
        className,
      )}
    >
      {dot ? (
        <span className="size-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />
      ) : null}
      {children}
    </span>
  )
}
