"use client"

import { useRef, type KeyboardEvent } from "react"

import { cn } from "@/lib/utils"

type OtpInputProps = {
  /** String de dígitos, largo `length`. Controlado por el padre. */
  value: string
  onChange: (value: string) => void
  length?: number
  /** Se dispara cuando se llega al largo completo. */
  onComplete?: (value: string) => void
  autoFocus?: boolean
  /** Prefijo de los id de cada caja ("codigo-0", "codigo-1"...), para el Label asociado. */
  idPrefix?: string
  className?: string
}

/**
 * Código de 6 dígitos: una caja por dígito, con auto-avance, borrado
 * hacia atrás y pegado (al pegar "471234" se reparte en las cajas).
 */
export function OtpInput({
  value,
  onChange,
  length = 6,
  onComplete,
  autoFocus,
  idPrefix = "codigo",
  className,
}: OtpInputProps) {
  const inputsRef = useRef<(HTMLInputElement | null)[]>([])
  const digits = Array.from({ length }, (_, i) => {
    const d = value[i]
    return d && /\d/.test(d) ? d : ""
  })

  // Los huecos intermedios se conservan como espacios ("4 1") para que
  // borrar un dígito del medio no desplace a los demás de caja.
  const emit = (nextDigits: string[]) => {
    onChange(nextDigits.map((d) => d || " ").join("").trimEnd())
    if (nextDigits.every(Boolean)) onComplete?.(nextDigits.join(""))
  }

  const focusBox = (index: number) => {
    inputsRef.current[Math.min(Math.max(index, 0), length - 1)]?.focus()
  }

  const handleChange = (index: number, raw: string) => {
    const cleaned = raw.replace(/\D/g, "")
    if (!cleaned) {
      const next = digits.slice()
      next[index] = ""
      emit(next)
      return
    }
    // Pegar o escribir: repartir desde la caja actual.
    const nextDigits = digits.slice()
    cleaned
      .split("")
      .forEach((digit, offset) => {
        if (index + offset < length) nextDigits[index + offset] = digit
      })
    emit(nextDigits)
    focusBox(index + cleaned.split("").length)
  }

  const handleKeyDown = (
    index: number,
    e: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      focusBox(index - 1)
    }
    if (e.key === "ArrowLeft") focusBox(index - 1)
    if (e.key === "ArrowRight") focusBox(index + 1)
  }

  return (
    <div
      role="group"
      aria-label="Código de verificación"
      className={cn("flex gap-2 sm:gap-2.5", className)}
    >
      {digits.map((digit, i) => (
        <input
          key={i}
          id={`${idPrefix}-${i}`}
          ref={(el) => {
            inputsRef.current[i] = el
          }}
          type="text"
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          aria-label={`Dígito ${i + 1} de ${length}`}
          value={digit}
          autoFocus={autoFocus && i === 0}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onFocus={(e) => e.target.select()}
          className="h-[56px] min-w-0 flex-1 rounded-xl border border-input bg-field py-0 text-center text-xl leading-[54px] font-semibold text-foreground shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40"
        />
      ))}
    </div>
  )
}
