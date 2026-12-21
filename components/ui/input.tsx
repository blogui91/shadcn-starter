import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

// Escala proporcional sobre el base (default = 47px): xs 35px · sm 41px ·
// lg 53px. `py-0` + `leading` = alto interior (tamaño − 2px de borde) para
// que el texto quede centrado verticalmente en cualquier tamaño.
const inputVariants = cva(
  // Adaptado al tema: el fondo es el token `field` (gray-25 en light,
  // graf-d en dark) en vez de transparente / input al 30% en dark.
  "w-full min-w-0 border border-input bg-field py-0 transition-colors outline-none file:inline-flex file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
  {
    variants: {
      size: {
        default:
          "h-[47px] rounded-[11px] px-[15px] text-[15px] leading-[45px] file:h-6",
        xs: "h-[35px] rounded-[9px] px-3 text-[13px] leading-[33px] file:h-5",
        sm: "h-[41px] rounded-[10px] px-3.5 text-sm leading-[39px] file:h-5",
        lg: "h-[53px] rounded-[13px] px-4 text-base leading-[51px] file:h-7",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

function Input({
  className,
  type,
  size,
  ...props
}: React.ComponentProps<"input"> & VariantProps<typeof inputVariants>) {
  return (
    <input
      type={type}
      data-slot="input"
      data-size={size}
      className={cn(inputVariants({ size, className }))}
      {...props}
    />
  )
}

export { Input, inputVariants }
