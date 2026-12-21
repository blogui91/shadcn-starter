import Link from "next/link"
import { CircleCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { AuthPanel } from "./auth-panel"

/** Confirmación final del flujo de recuperación. */
export function PasswordChanged({ loginHref = "/login" }: { loginHref?: string }) {
  return (
    <AuthPanel
      icon={<CircleCheck className="size-11 text-success" strokeWidth={1.5} aria-hidden="true" />}
      title="Contraseña actualizada"
      description="Ya puede iniciar sesión con su nueva contraseña."
      footer={
        <p className="text-sm text-muted-foreground">
          Para soporte, escriba a{" "}
          <a
            href="mailto:contacto@armasec.mx"
            className="font-semibold text-brand underline underline-offset-[3px] hover:text-foreground"
          >
            contacto@armasec.mx
          </a>
          .
        </p>
      }
    >
      <div>
        <Button
          render={<Link href={loginHref} />}
          nativeButton={false}
          variant="outline"
          className="w-fit px-5"
        >
          Volver al inicio de sesión
        </Button>
      </div>
    </AuthPanel>
  )
}
