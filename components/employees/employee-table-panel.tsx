"use client"

import type { ReactNode } from "react"
import { Copy, Eye, Lock, MoreHorizontal, Pencil, Trash2 } from "lucide-react"

import { DataTable, type DataTableColumn } from "@/components/data-table"
import { EmptyState, Panel } from "@/components/panel"
import { StatusPill, type StatusPillTone } from "@/components/status-pill"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export type Employee = {
  id: string
  name: string
  /** Número de empleado, se muestra como "No. …" en mono. */
  employeeNo: string
  /** Valores ya enmascarados para mostrar, p. ej. "DOEJ...01". */
  curp?: string
  /** Valores ya enmascarados para mostrar, p. ej. "DOEJ...A1". */
  rfc?: string
  /** Teléfono ya enmascarado, p. ej. "+52 81 .... 4821". */
  phone?: string
  email?: string
  statusLabel: string
  statusTone?: StatusPillTone
}

export type EmployeePrimaryAction = "invite" | "qr"

type EmployeeTablePanelProps = {
  employees: Employee[]
  title?: ReactNode
  description?: ReactNode
  /** Acción principal por fila: "Invitar" (con datos) o "Mostrar QR" (sin contacto). */
  primaryAction?: EmployeePrimaryAction
  /** Con pago pendiente, la acción principal va bloqueada (ícono de candado). */
  locked?: boolean
  onEdit?: (employee: Employee) => void
  onPrimaryAction?: (employee: Employee) => void
  /** Opciones del menú "..." de cada fila. */
  onView?: (employee: Employee) => void
  onDelete?: (employee: Employee) => void
  onSelectionChange?: (ids: Set<string>) => void
  /** Botón del encabezado, p. ej. "Invitar a todos". Solo se muestra si hay empleados. */
  headerAction?: ReactNode
  /** Leyenda bajo `headerAction`, p. ej. "Disponible al confirmarse su pago". */
  headerActionCaption?: ReactNode
  /** Nota al pie del panel, separada por una línea. */
  footerNote?: ReactNode
  /** Estado vacío cuando employees.length === 0. */
  emptyIcon?: ReactNode
  emptyTitle?: ReactNode
  emptyDescription?: ReactNode
  className?: string
}

function IdentificationCell({ employee }: { employee: Employee }) {
  const items = [
    employee.curp ? { label: "CURP", value: employee.curp } : null,
    employee.rfc ? { label: "RFC", value: employee.rfc } : null,
  ].filter(Boolean) as { label: string; value: string }[]

  if (items.length === 0) {
    return <span className="text-sm text-muted-foreground">Sin CURP ni RFC</span>
  }

  return (
    <div className="flex flex-col gap-0.5">
      {items.map((item) => (
        <p key={item.label} className="font-mono text-xs whitespace-nowrap text-foreground">
          <span className="text-muted-foreground">{item.label}&nbsp;&nbsp;</span>
          {item.value}
        </p>
      ))}
    </div>
  )
}

function ContactCell({ employee }: { employee: Employee }) {
  if (!employee.phone && !employee.email) {
    return <span className="text-sm text-muted-foreground">Sin celular ni correo</span>
  }

  return (
    <div className="flex flex-col gap-0.5">
      {employee.phone ? (
        <p className="font-mono text-xs whitespace-nowrap text-foreground">{employee.phone}</p>
      ) : null}
      {employee.email ? (
        <p className="text-sm whitespace-nowrap text-foreground">{employee.email}</p>
      ) : null}
    </div>
  )
}

const employeeColumns: DataTableColumn<Employee>[] = [
  {
    id: "empleado",
    header: "Empleado",
    cell: (employee) => (
      <div className="flex flex-col gap-0.5">
        <p className="text-sm font-semibold text-foreground">{employee.name}</p>
        <p className="font-mono text-[11px] text-muted-foreground">No.&nbsp;&nbsp;{employee.employeeNo}</p>
      </div>
    ),
  },
  {
    id: "identificacion",
    header: "Identificación",
    cell: (employee) => <IdentificationCell employee={employee} />,
  },
  {
    id: "contacto",
    header: "Contacto",
    cell: (employee) => <ContactCell employee={employee} />,
  },
  {
    id: "estatus",
    header: "Estatus",
    cell: (employee) => (
      <StatusPill tone={employee.statusTone ?? "neutral"}>{employee.statusLabel}</StatusPill>
    ),
  },
]

/**
 * Panel de empleados construido sobre Panel + DataTable: mismo
 * encabezado (título, conteo "N EMPLEADOS", acción) con o sin datos —
 * si la lista viene vacía muestra el estado punteado.
 */
export function EmployeeTablePanel({
  employees,
  title,
  description,
  primaryAction = "invite",
  locked = false,
  onEdit,
  onPrimaryAction,
  onView,
  onDelete,
  onSelectionChange,
  headerAction,
  headerActionCaption,
  footerNote,
  emptyIcon,
  emptyTitle,
  emptyDescription,
  className,
}: EmployeeTablePanelProps) {
  const showHeaderAction = employees.length > 0 && headerAction

  return (
    <Panel
      title={title}
      description={description}
      meta={`${employees.length} empleados`}
      actions={
        showHeaderAction ? (
          <div className="flex flex-col items-end gap-1.5">
            {headerAction}
            {headerActionCaption ? (
              <span className="text-[11px] text-muted-foreground">
                {headerActionCaption}
              </span>
            ) : null}
          </div>
        ) : undefined
      }
      footer={
        footerNote ? (
          <p className="text-[13px] text-muted-foreground">{footerNote}</p>
        ) : undefined
      }
      className={className}
    >
      <DataTable
        selectable
        columns={employeeColumns}
        data={employees}
        getRowId={(employee) => employee.id}
        getRowLabel={(employee) => employee.name}
        onSelectedChange={onSelectionChange}
        caption={typeof title === "string" ? title : "Empleados"}
        empty={
          emptyTitle ? (
            <EmptyState
              icon={emptyIcon}
              title={emptyTitle}
              description={emptyDescription}
            />
          ) : undefined
        }
        rowActions={(employee) => (
          <div className="flex items-center justify-end gap-2">
            {primaryAction === "invite" && onEdit ? (
              <Button
                type="button"
                variant="outline"
                size="xs"
                onClick={() => onEdit(employee)}
              >
                Editar
              </Button>
            ) : null}
            <Button
              type="button"
              variant="outline"
              size="xs"
              disabled={locked}
              onClick={() => onPrimaryAction?.(employee)}
            >
              {locked ? <Lock aria-hidden="true" /> : null}
              {primaryAction === "invite" ? "Invitar" : "Mostrar QR"}
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    className="data-popup-open:bg-accent"
                    aria-label={`Más acciones para ${employee.name}`}
                  />
                }
              >
                <MoreHorizontal aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-48">
                <DropdownMenuItem onClick={() => onView?.(employee)}>
                  <Eye aria-hidden="true" />
                  Ver detalle
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onEdit?.(employee)}>
                  <Pencil aria-hidden="true" />
                  Editar
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() =>
                    void navigator.clipboard
                      ?.writeText(employee.employeeNo)
                      ?.catch(() => undefined)
                  }
                >
                  <Copy aria-hidden="true" />
                  Copiar número de empleado
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => onDelete?.(employee)}
                >
                  <Trash2 aria-hidden="true" />
                  Eliminar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      />
    </Panel>
  )
}
