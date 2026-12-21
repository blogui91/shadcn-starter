import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

/**
 * Anillo de progreso (2/4) con etiqueta centrada vía children.
 * El arco usa el token `success` y el riel el token `border`, así el
 * color se adapta solo a light/dark.
 */
export function ProgressRing({
  value,
  max,
  size = 72,
  strokeWidth = 5,
  className,
  trackClassName,
  indicatorClassName,
  children,
}: {
  value: number
  max: number
  size?: number
  strokeWidth?: number
  className?: string
  trackClassName?: string
  indicatorClassName?: string
  children?: ReactNode
}) {
  const percent = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0

  return (
    <div
      className={cn("relative grid shrink-0 place-items-center", className)}
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      <svg
        viewBox="0 0 36 36"
        className="absolute inset-0 -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="18"
          cy="18"
          r="15.9155"
          fill="none"
          strokeWidth={strokeWidth}
          className={cn("text-border", trackClassName)}
          stroke="currentColor"
        />
        <circle
          cx="18"
          cy="18"
          r="15.9155"
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={`${percent} 100`}
          className={cn("text-success transition-[stroke-dasharray] duration-500", indicatorClassName)}
          stroke="currentColor"
        />
      </svg>
      {children}
    </div>
  )
}
