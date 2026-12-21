"use client"

import * as React from "react"
import { cn } from "cn"

// Base UI no trae primitive de Label: se usa el <label> nativo, que ya
// asocia el texto al control con htmlFor.
function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        // Nuestro label de formulario: 12.5px semibold (configurado aquí,
        // no en cada uso).
        "flex items-center gap-2 text-[12.5px] leading-none font-semibold select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Label }
