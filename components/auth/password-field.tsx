"use client"

import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

/**
 * Campo de contraseña con toggle Mostrar/Ocultar y contador n/256.
 * Reemplaza el truco <textarea> + [-webkit-text-security:disc]:
 * acá solo cambia el `type` del Input.
 */
export function PasswordField({
  id,
  label,
  placeholder,
  autoComplete = "new-password",
  minLength,
  required,
  className,
}: {
  id: string
  label: string
  placeholder: string
  autoComplete?: string
  /** Si se pasa, el contador muestra "n / 256" al escribir (pantallas de definición). */
  minLength?: number
  required?: boolean
  className?: string
}) {
  const [visible, setVisible] = useState(false)
  const [value, setValue] = useState("")

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={id}>
        {label}
      </Label>
      <div className="relative">
        <Input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => setValue(e.target.value.slice(0, 256))}
          placeholder={placeholder}
          autoComplete={autoComplete}
          autoCapitalize="off"
          spellCheck={false}
          required={required}
          minLength={minLength}
          maxLength={256}
          // Solo el padding derecho: deja hueco al toggle Mostrar/Ocultar
          // y al contador. El resto (alto, fuente, centrado) va en ui/input.
          className="pe-24"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-controls={id}
          aria-pressed={visible}
          className="absolute inset-y-0 right-1.5 flex items-center gap-1.5 px-2 text-[13px] font-semibold text-foreground"
        >
          {visible ? (
            <EyeOff className="size-4" aria-hidden="true" />
          ) : (
            <Eye className="size-4" aria-hidden="true" />
          )}
          {visible ? "Ocultar" : "Mostrar"}
        </button>
        {minLength ? (
          <span
            aria-hidden="true"
            className={cn(
              "absolute right-[13px] bottom-[6px] font-mono text-[11px] leading-none text-muted-foreground transition-opacity duration-200",
              value ? "opacity-100" : "opacity-0",
            )}
          >
            {value.length} / 256
          </span>
        ) : null}
      </div>
    </div>
  )
}
