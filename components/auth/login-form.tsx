"use client"

import { useState, type FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { AuthPanel, BackLink } from "./auth-panel"
import { AccountTypeSwitch, type AccountType } from "./account-type-switch"
import { EmailField } from "./email-field"
import { PasswordField } from "./password-field"

const supportLinkClassName =
  "text-[13px] font-semibold text-brand underline underline-offset-[3px] hover:text-foreground"

export function LoginForm({
  accountType,
  onAccountTypeChange,
  onSubmit,
}: {
  accountType?: AccountType
  onAccountTypeChange?: (value: AccountType) => void
  onSubmit?: (e: FormEvent<HTMLFormElement>) => void
}) {
  const [type, setType] = useState<AccountType>("organizacion")
  const value = accountType ?? type
  const handleChange = (next: AccountType) => {
    setType(next)
    onAccountTypeChange?.(next)
  }

  return (
    <AuthPanel
      back={<BackLink href="/">Volver al sitio</BackLink>}
      aboveTitle={
        <AccountTypeSwitch value={value} onChange={handleChange} />
      }
      title="Inicie sesión"
      description="Ingrese con el correo y la contraseña de su cuenta."
      footer={
        <>
          <a href="/recuperar" className={supportLinkClassName}>
            ¿Olvidó su contraseña?
          </a>
          <a href="mailto:contacto@armasec.mx" className={supportLinkClassName}>
            ¿Necesita soporte?
          </a>
        </>
      }
    >
      <form
        className="flex flex-col gap-3.5"
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit?.(e)
        }}
      >
        <EmailField />
        <PasswordField
          id="contrasena"
          label="Contraseña"
          placeholder="Contraseña"
          autoComplete="current-password"
          required
        />
        <Button type="submit" className="w-full">
          Iniciar sesión
        </Button>
        <Button type="button" variant="outline" className="w-full">
          Crear cuenta
        </Button>
      </form>
    </AuthPanel>
  )
}
