"use client"

import type { FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { AuthPanel } from "./auth-panel"
import { PasswordField } from "./password-field"

const helperClassName = "text-[12px] leading-relaxed text-muted-foreground"

/** Primera sesión: obliga a definir una contraseña nueva (mínimo 15 caracteres). */
export function UpdatePasswordForm({
  onSubmit,
}: {
  onSubmit?: (e: FormEvent<HTMLFormElement>) => void
}) {
  return (
    <AuthPanel
      title="Actualice su contraseña"
      description="Es su primer inicio de sesión. Por seguridad, defina una nueva contraseña antes de continuar."
      footer={
        <a
          href="mailto:contacto@armasec.mx"
          className="text-[13px] font-semibold text-brand underline underline-offset-[3px] hover:text-foreground"
        >
          ¿Necesita soporte?
        </a>
      }
    >
      <form
        className="flex flex-col gap-3.5"
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit?.(e)
        }}
      >
        <PasswordField
          id="n-nueva"
          label="Nueva contraseña"
          placeholder="Nueva contraseña"
          required
          minLength={15}
        />
        <PasswordField
          id="n-conf"
          label="Confirmar contraseña"
          placeholder="Repita la contraseña"
          required
          minLength={15}
        />
        <p className={helperClassName}>
          Mínimo 15 caracteres y hasta 256. Se aceptan espacios y cualquier
          carácter. No use contraseñas comunes o filtradas: se revisan al
          guardar.
        </p>
        <Button type="submit" className="w-full">
          Guardar y continuar
        </Button>
      </form>
    </AuthPanel>
  )
}
