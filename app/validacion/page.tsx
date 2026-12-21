import { ValidationStatusPanel } from "@/components/validation-status-panel"

export default function ValidationPage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-[560px] items-start px-4 py-10 sm:px-6">
      <ValidationStatusPanel
        className="w-full"
        items={[
          {
            id: "tipo-organizacion",
            label: "Tipo de organización",
            description: "Empresa privada",
            complete: true,
          },
          {
            id: "kit-legal",
            label: "Kit legal",
            description: "3 de 10 adjuntos",
            complete: false,
          },
          {
            id: "categorias",
            label: "Categorías de inventario",
            description: "3 seleccionadas",
            complete: true,
          },
          {
            id: "declaracion",
            label: "Declaración aceptada",
            description: "Marque la casilla al final",
            complete: false,
          },
        ]}
        note="Una vez enviada, ARMASEC revisará su documentación y le notificará si fue aprobada o si requiere correcciones. Mientras tanto, puede continuar con el pago."
      />
    </main>
  )
}
