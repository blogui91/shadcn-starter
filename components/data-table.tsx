"use client"

import { useMemo, useState, type ReactNode } from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

export type DataTableColumn<T> = {
  id: string
  header: ReactNode
  cell: (row: T) => ReactNode
  headerClassName?: string
  cellClassName?: string
  align?: "left" | "center" | "right"
}

type SelectionProps<T> = {
  /** Muestra la columna de checkboxes de selección. */
  selectable?: boolean
  /** Selección controlada. Si se omite, la tabla la maneja internamente. */
  selectedIds?: Iterable<string>
  /** Selección inicial cuando no es controlada. */
  defaultSelectedIds?: Iterable<string>
  onSelectedChange?: (ids: Set<string>) => void
  /** Texto accesible para el checkbox de cada fila. */
  getRowLabel?: (row: T) => string
}

type DataTableProps<T> = SelectionProps<T> & {
  columns: DataTableColumn<T>[]
  data: T[]
  getRowId: (row: T) => string
  /** Acciones de la última columna (botones Editar/Invitar/...). */
  rowActions?: (row: T) => ReactNode
  /** Encabezado de la columna de acciones. */
  actionsHeader?: ReactNode
  /** Texto accesible del <table>. */
  caption?: string
  /** Se renderiza en lugar de la tabla cuando no hay datos (p. ej. EmptyState). */
  empty?: ReactNode
  className?: string
}

const alignClasses = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const

/**
 * Tabla genérica por columnas, con selección opcional por checkbox
 * (encabezado con estado indeterminado), columna final de acciones y
 * scroll horizontal en pantallas angostas. Pensada para vivir dentro
 * de un Panel; los encabezados salen en mono pequeño mayúsculas.
 */
export function DataTable<T>({
  columns,
  data,
  getRowId,
  rowActions,
  actionsHeader = "Acción",
  caption,
  empty,
  selectable = false,
  selectedIds,
  defaultSelectedIds,
  onSelectedChange,
  getRowLabel,
  className,
}: DataTableProps<T>) {
  const [internalIds, setInternalIds] = useState<Set<string>>(
    () => new Set(defaultSelectedIds ?? []),
  )

  const selected = useMemo(
    () => new Set(selectedIds ?? internalIds),
    [selectedIds, internalIds],
  )

  const applySelection = (next: Set<string>) => {
    if (selectedIds === undefined) setInternalIds(next)
    onSelectedChange?.(next)
  }

  const toggleRow = (row: T, checked: boolean) => {
    const next = new Set(selected)
    if (checked) next.add(getRowId(row))
    else next.delete(getRowId(row))
    applySelection(next)
  }

  const allSelected =
    data.length > 0 && data.every((row) => selected.has(getRowId(row)))
  const someSelected = data.some((row) => selected.has(getRowId(row)))

  const toggleAll = (checked: boolean) => {
    applySelection(
      checked ? new Set(data.map(getRowId)) : new Set(),
    )
  }

  if (data.length === 0) return empty ?? null

  return (
    <div className={cn("w-full overflow-x-auto", className)}>
      <table className="w-full min-w-[720px] border-collapse text-left">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className="border-b border-border">
            {selectable ? (
              <th scope="col" className="w-10 pb-3 pr-0">
                <Checkbox
                  checked={
                    allSelected
                      ? true
                      : someSelected
                        ? "indeterminate"
                        : false
                  }
                  onCheckedChange={(checked) => toggleAll(checked === true)}
                  aria-label="Seleccionar todos los registros"
                />
              </th>
            ) : null}
            {columns.map((column) => (
              <th
                key={column.id}
                scope="col"
                className={cn(
                  "pb-3 pr-4 text-[11px] font-semibold tracking-[0.08em] whitespace-nowrap text-muted-foreground uppercase last:pr-0",
                  alignClasses[column.align ?? "left"],
                  column.headerClassName,
                )}
              >
                {column.header}
              </th>
            ))}
            {rowActions ? (
              <th
                scope="col"
                className="pb-3 pl-4 text-right text-[11px] font-semibold tracking-[0.08em] whitespace-nowrap text-muted-foreground uppercase"
              >
                {actionsHeader}
              </th>
            ) : null}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => {
            const id = getRowId(row)
            const checked = selected.has(id)
            return (
              <tr
                key={id}
                className={cn(
                  "border-b border-border transition-colors last:border-b-0",
                  selectable && checked && "bg-muted/60",
                )}
              >
                {selectable ? (
                  <td className="w-10 py-3.5 pr-0 align-top">
                    <Checkbox
                      checked={checked}
                      onCheckedChange={(next) => toggleRow(row, next === true)}
                      aria-label={`Seleccionar a ${getRowLabel?.(row) ?? id}`}
                    />
                  </td>
                ) : null}
                {columns.map((column) => (
                  <td
                    key={column.id}
                    className={cn(
                      "py-3.5 pr-4 align-top last:pr-0",
                      alignClasses[column.align ?? "left"],
                      column.cellClassName,
                    )}
                  >
                    {column.cell(row)}
                  </td>
                ))}
                {rowActions ? (
                  <td className="py-3.5 pl-4 align-top whitespace-nowrap">
                    {rowActions(row)}
                  </td>
                ) : null}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
