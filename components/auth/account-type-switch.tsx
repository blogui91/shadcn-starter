"use client"

import { cn } from "@/lib/utils"

export type AccountType = "organizacion" | "persona"

const options: { value: AccountType; label: string }[] = [
  { value: "organizacion", label: "Organización" },
  { value: "persona", label: "Persona" },
]

/**
 * Selector "Tipo de cuenta" de la pantalla de acceso.
 * El seleccionado sale de bg-primary (graf en light, acero-l en dark).
 */
export function AccountTypeSwitch({
  value,
  onChange,
  id = "tipo-cuenta",
}: {
  value: AccountType
  onChange: (value: AccountType) => void
  id?: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span id={id} className="text-[12.5px] font-semibold text-foreground">
        Tipo de cuenta
      </span>
      <div
        role="radiogroup"
        aria-labelledby={id}
        className="flex rounded-[14px] border border-border bg-muted p-1"
      >
        {options.map((option) => {
          const selected = option.value === value
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option.value)}
              className={cn(
                "h-[44px] flex-1 rounded-[11px] text-[15px] font-semibold transition-colors",
                selected
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-foreground hover:bg-accent",
              )}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
