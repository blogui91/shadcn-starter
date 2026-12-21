import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

/** Campo "Usuario (correo electrónico)" compartido por login y recuperación. */
export function EmailField({
  id = "correo",
  label = "Usuario (correo electrónico)",
  required = true,
  className,
}: {
  id?: string
  label?: string
  required?: boolean
  className?: string
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={id}>
        {label}
      </Label>
      <Input
        id={id}
        name={id}
        type="email"
        required={required}
        autoComplete="username"
        placeholder="nombre@organizacion.com"
      />
    </div>
  )
}
