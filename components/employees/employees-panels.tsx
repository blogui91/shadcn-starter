"use client"

import {
  ChevronDown,
  ClipboardPaste,
  Clock,
  Download,
  FileText,
  FileUp,
  Lock,
  QrCode,
  Upload,
  UserPlus,
  Users,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { EmptyState, Panel, panelClassName, StepHeader } from "@/components/panel"
import { cn } from "@/lib/utils"
import { EmployeeTablePanel, type Employee } from "./employee-table-panel"

const completeEmployees: Employee[] = [
  {
    id: "00123",
    name: "JOHN DOE",
    employeeNo: "00123",
    curp: "DOEJ...01",
    rfc: "DOEJ...A1",
    phone: "+52 81 .... 4821",
    email: "john.doe@correo.com",
    statusLabel: "Listo",
  },
  {
    id: "00124",
    name: "José Luis Ramírez García",
    employeeNo: "00124",
    rfc: "RAGL...K7",
    phone: "+52 81 .... 1077",
    statusLabel: "Listo",
  },
  {
    id: "00125",
    name: "JANE DOE",
    employeeNo: "00125",
    curp: "DOEJ...05",
    phone: "+52 81 .... 3350",
    email: "jane.doe@correo.com",
    statusLabel: "Listo",
  },
  {
    id: "00127",
    name: "Ana Ejemplo",
    employeeNo: "00127",
    curp: "EEXA...03",
    rfc: "EEXA...P4",
    email: "ana.ejemplo@correo.com",
    statusLabel: "Listo",
  },
  {
    id: "00128",
    name: "Carlos Muestra",
    employeeNo: "00128",
    phone: "+52 81 .... 9034",
    statusLabel: "Listo",
  },
  {
    id: "00132",
    name: "Sofía Ejemplo",
    employeeNo: "00132",
    curp: "EEXS...06",
    phone: "+52 81 .... 2256",
    email: "sofia.ejemplo@correo.com",
    statusLabel: "Listo",
  },
]

const noContactEmployees: Employee[] = [
  {
    id: "00126",
    name: "Juan Pérez",
    employeeNo: "00126",
    curp: "PEXJ...07",
    statusLabel: "Sin medio de contacto",
  },
  {
    id: "00129",
    name: "María Ejemplo",
    employeeNo: "00129",
    rfc: "EEMA...H3",
    statusLabel: "Sin medio de contacto",
  },
  {
    id: "00130",
    name: "Pedro Prueba",
    employeeNo: "00130",
    statusLabel: "Sin medio de contacto",
  },
  {
    id: "00131",
    name: "Laura Demo",
    employeeNo: "00131",
    curp: "DEXL...02",
    rfc: "DEXL...K2",
    statusLabel: "Sin medio de contacto",
  },
]

/**
 * Paso 5: alta de empleados. Ejemplo de uso de las bases:
 * Panel deja hueco para el layout; EmployeeTablePanel (Panel +
 * DataTable) cubre las dos listas, con datos o en estado vacío.
 * `locked` representa el pago en revisión.
 */
export function EmployeesPanels() {
  return (
    <div className="flex flex-col gap-5">
      <StepHeader
        eyebrow="Paso 5 de 5"
        title={
          <>
            Dé de alta a sus <span className="text-brand">empleados</span>
          </>
        }
        description="Cargue su lista con el layout o agregue a cada empleado. Quien tiene celular o correo recibe su liga de onboarding; quien no, la abre con un QR desde esta pantalla."
      />

      {/* Aviso de pago: no es un Panel con header, es composición libre
          sobre la misma superficie (panelClassName). */}
      <section
        className={cn(
          panelClassName,
          "flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6",
        )}
      >
        <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
          <Clock className="size-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground">
            Adelante su lista mientras confirmamos su pago
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Puede cargar y editar a sus empleados desde ahora. Las
            invitaciones y los QR de onboarding se habilitan en cuanto
            registremos su depósito.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <span className="rounded-full bg-warning-soft px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-warning-soft-foreground uppercase">
            Pago en revisión
          </span>
          <Button variant="outline" size="sm">
            Ver estatus del pago
          </Button>
        </div>
      </section>

      <Panel
        title="Suba su layout de empleados"
        description="El layout base lleva nombre, número de empleado, CURP, RFC, celular y correo. Solo el nombre y el número de empleado son obligatorios."
        actions={
          <a
            href="#layout-base"
            className="inline-flex items-center gap-1.5 pt-0.5 text-[13px] font-semibold text-brand hover:text-foreground"
          >
            <Download className="size-4" aria-hidden="true" />
            Descargar layout base
          </a>
        }
      >
        <EmptyState
          icon={<Upload className="size-5" aria-hidden="true" />}
          title="Arraste aquí su layout de empleados o selecciónelo desde su equipo."
          titleClassName="font-normal"
        >
          <Button size="sm">Seleccionar archivo</Button>
          <p className="max-w-xl text-[13px] leading-relaxed text-muted-foreground">
            Revisamos el formato de cada renglón. Si alguno no lo cumple, se
            le indica aquí con el motivo y el archivo no se carga.
          </p>
        </EmptyState>
      </Panel>

      <Panel
        title="Agregar uno a uno"
        description="Para altas sueltas, cuando no convenga usar el layout."
        actions={
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  className="data-popup-open:bg-muted"
                />
              }
            >
              Abrir
              <ChevronDown className="size-4" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-56">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Agregar uno a uno</DropdownMenuLabel>
                <DropdownMenuItem>
                  <UserPlus aria-hidden="true" />
                  Agregar empleado
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <ClipboardPaste aria-hidden="true" />
                  Pegar lista de empleados
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <FileUp aria-hidden="true" />
                  Importar desde archivo
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        }
      />

      <EmployeeTablePanel
        employees={completeEmployees}
        title="Con datos completos"
        description="Traen identificación y un celular o un correo. Reciben su liga de onboarding por SMS, WhatsApp o correo electrónico."
        locked
        onEdit={() => {}}
        headerAction={
          <Button variant="outline" disabled size="sm">
            <Lock aria-hidden="true" />
            Invitar a todos
          </Button>
        }
        headerActionCaption="Disponible al confirmarse su pago"
        footerNote="«Invitar» e «Invitar a todos» se activan solos cuando confirmemos su pago. No necesita volver a cargar su lista."
        emptyIcon={<Users className="size-5" aria-hidden="true" />}
        emptyTitle="Aún no hay empleados con datos completos"
        emptyDescription="Aparecen aquí conforme se lee su layout: quienes traen identificación y un celular o un correo."
      />

      <EmployeeTablePanel
        employees={noContactEmployees}
        title="Sin medio de contacto"
        description="Solo tenemos su identificación. Muestre a cada uno su QR para que haga el onboarding desde su celular, o pida sus datos con un formulario."
        primaryAction="qr"
        locked
        headerAction={
          <Button variant="outline" size="sm">
            <FileText aria-hidden="true" />
            Generar formulario de recopilación de datos
          </Button>
        }
        footerNote="«Mostrar QR» estará disponible al confirmarse su pago. El formulario de recopilación de datos puede generarlo desde ahora."
        emptyIcon={<QrCode className="size-5" aria-hidden="true" />}
        emptyTitle="Nadie sin medio de contacto"
        emptyDescription="Aparecen aquí quienes vengan en su layout sin celular ni correo. Podrá mostrarles su QR o pedir sus datos con un formulario."
      />
    </div>
  )
}
