"use client"

import type { FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { AuthPanel, BackLink } from "./auth-panel"
import { EmailField } from "./email-field"

/** Paso 1 de 3: pedir el código de recuperación por correo. */
export function RecoverRequestForm({
  onSubmit,
}: {
  onSubmit?: (e: FormEvent<HTMLFormElement>) => void
}) {
  return (
    <AuthPanel
      back={<BackLink href="/login">Volver a iniciar sesión</BackLink>}
      eyebrow="Paso 1 de 3"
      title="Recupere su contraseña"
      description="Escriba el correo de su cuenta. Si existe en nuestra base de datos, le enviaremos un código de recuperación."
    >
      <form
        className="flex flex-col gap-3.5"
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit?.(e)
        }}
      >
        <EmailField />
        <Button type="submit" className="w-full">
          Enviar código
        </Button>
      </form>
      <p className="text-[13px] text-muted-foreground">
        ¿No tiene acceso a ese correo? Escriba a{" "}
        <a
          href="mailto:contacto@armasec.mx"
          className="font-semibold text-brand underline underline-offset-[3px] hover:text-foreground"
        >
          contacto@armasec.mx
        </a>
        .
      </p>
    </AuthPanel>
  )
}
