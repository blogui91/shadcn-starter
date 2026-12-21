"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { AuthPanel, BackLink } from "./auth-panel"
import { OtpInput } from "./otp-input"

/** Paso 2 de 3: escribir el código de 6 dígitos enviado por correo. */
export function RecoverVerifyForm({
  onVerify,
  onResend,
  onChangeEmail,
}: {
  onVerify?: (code: string) => void
  onResend?: () => void
  onChangeEmail?: () => void
}) {
  const [code, setCode] = useState("")
  const digits = code.replace(/\s/g, "")
  const complete = digits.length === 6

  return (
    <AuthPanel
      back={<BackLink onClick={onChangeEmail}>Cambiar correo</BackLink>}
      eyebrow="Paso 2 de 3"
      title="Revise su correo"
      description="Si el correo existe en nuestra base de datos, le enviamos un código de 6 dígitos. Escríbalo para continuar."
    >
      <form
        className="flex flex-col gap-3.5"
        onSubmit={(e) => {
          e.preventDefault()
          if (complete) onVerify?.(digits)
        }}
      >
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="codigo-0">
            Código de verificación
          </Label>
          <OtpInput value={code} onChange={setCode} autoFocus />
        </div>
        <Button
          type="submit"
          disabled={!complete}
          className="w-full"
        >
          Verificar código
        </Button>
      </form>
      <div className="flex flex-col gap-1.5">
        <button
          type="button"
          onClick={onResend}
          className="w-fit text-[13px] font-semibold text-brand underline underline-offset-[3px] hover:text-foreground"
        >
          Reenviar código
        </button>
        <p className="text-[13px] text-muted-foreground">
          El código vence en 8 minutos.
        </p>
      </div>
    </AuthPanel>
  )
}
