import type { ReactNode } from "react"
import Link from "next/link"
import { Check, ChevronRight } from "lucide-react"

import { Panel } from "@/components/panel"
import { ProgressRing } from "@/components/progress-ring"
import { cn } from "@/lib/utils"

export type ValidationItem = {
  id: string
  label: ReactNode
  description?: ReactNode
  complete: boolean
  /** Si se pasa, la fila es un enlace a ese paso. */
  href?: string
  onClick?: () => void
}

type ValidationStatusPanelProps = {
  title?: ReactNode
  items: ValidationItem[]
  /** Texto del resumen; por defecto se deriva de los items. */
  summaryTitle?: ReactNode
  summaryDescription?: ReactNode
  /** Caja informativa al pie (bg-muted, sin borde superior). */
  note?: ReactNode
  className?: string
}

function RequirementStatus({ complete }: { complete: boolean }) {
  if (complete) {
    return (
      <span
        className="grid size-6 shrink-0 place-items-center rounded-full bg-success text-success-foreground"
        aria-hidden="true"
      >
        <Check className="size-3.5" strokeWidth={3} />
      </span>
    )
  }
  return (
    <span
      className="size-6 shrink-0 rounded-full border border-input"
      aria-hidden="true"
    />
  )
}

/**
 * "Estado de validación": resumen con anillo n/total + barras
 * segmentadas, lista de requisitos con check/círculo y nota al pie.
 * El avance se calcula de `items` (props summary* para sobrescribirlo).
 */
export function ValidationStatusPanel({
  title = "Estado de validación",
  items,
  summaryTitle,
  summaryDescription,
  note,
  className,
}: ValidationStatusPanelProps) {
  const total = items.length
  const completed = items.filter((item) => item.complete).length
  const remaining = total - completed
  const isComplete = total > 0 && remaining === 0

  const heading =
    summaryTitle ??
    (isComplete ? "Completa" : "Incompleta")
  const detail =
    summaryDescription ??
    (isComplete
      ? "Todos los requisitos están cumplidos."
      : `Faltan ${remaining} requisito${remaining === 1 ? "" : "s"} para poder enviar.`)

  return (
    <Panel title={title} titleAs="h3" className={className}>
      <div className="flex flex-col gap-5">
        <div className="rounded-xl bg-muted p-4">
          <div className="flex items-center gap-4">
            <ProgressRing value={completed} max={total} size={72} strokeWidth={5}>
              <span className="text-sm font-semibold text-foreground">
                {completed}/{total}
              </span>
            </ProgressRing>
            <div className="flex min-w-0 flex-col gap-0.5">
              <p className="text-[15px] font-semibold text-foreground">{heading}</p>
              <p className="text-[13px] text-muted-foreground">{detail}</p>
            </div>
          </div>
          <div
            className="mt-4 flex gap-1.5"
            role="progressbar"
            aria-valuenow={completed}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-label="Requisitos cumplidos"
          >
            {items.map((item) => (
              <span
                key={item.id}
                className={cn(
                  "h-1.5 flex-1 rounded-full",
                  item.complete ? "bg-success" : "bg-border",
                )}
              />
            ))}
          </div>
        </div>

        <ul className="divide-y divide-border">
          {items.map((item) => {
            const content = (
              <>
                <RequirementStatus complete={item.complete} />
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-sm font-semibold text-foreground">
                    {item.label}
                  </span>
                  {item.description ? (
                    <span className="text-[13px] text-muted-foreground">
                      {item.description}
                    </span>
                  ) : null}
                </span>
                {item.href ? (
                  <ChevronRight
                    className="size-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                ) : null}
              </>
            )
            const rowClassName = "flex items-start gap-3 py-3.5"

            return (
              <li key={item.id}>
                {item.href ? (
                  <Link href={item.href} className={cn(rowClassName, "group")}>
                    {content}
                  </Link>
                ) : item.onClick ? (
                  <button
                    type="button"
                    onClick={item.onClick}
                    className={cn(rowClassName, "w-full text-left")}
                  >
                    {content}
                  </button>
                ) : (
                  <div className={rowClassName}>{content}</div>
                )}
              </li>
            )
          })}
        </ul>

        {note ? (
          <div className="rounded-xl bg-muted p-4">
            <p className="text-[13px] leading-relaxed text-muted-foreground">{note}</p>
          </div>
        ) : null}
      </div>
    </Panel>
  )
}
