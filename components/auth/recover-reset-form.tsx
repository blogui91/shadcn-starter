"use client"

import type { FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { AuthPanel, BackLink } from "./auth-panel"
import { PasswordField } from "./password-field"

/** Paso 3 de 3: definir la contraseña nueva con el código ya verificado. */
export function RecoverResetForm({
  onSubmit,
}: {
  onSubmit?: (e: FormEvent<HTMLFormElement>) => void
}) {
  return (
    <AuthPanel
      back={<BackLink href="/login">Volver a iniciar sesión</BackLink>}
      eyebrow="Paso 3 de 3"
      title="Defina su nueva contraseña"
      description="Será la contraseña de su cuenta a partir de ahora."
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
        <p className="text-[12px] leading-relaxed text-muted-foreground">
          Mínimo 15 caracteres y hasta 256. Se aceptan espacios y cualquier
          carácter. No use contraseñas comunes o filtradas: se revisan al
          guardar.
        </p>
        <Button type="submit" className="w-full">
          Guardar contraseña
        </Button>
      </form>
    </AuthPanel>
  )
}
