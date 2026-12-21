# app-web

Next.js 16 (App Router) + Tailwind CSS v4 + shadcn/ui (preset `radix-nova`, sobre Radix UI),
con el tema propio aplicado vía tokens CSS — light/dark sin clases `dark:` en los componentes.

```bash
npm run dev    # desarrollo
npm run build  # producción
```

## Rutas demo

| Ruta | Qué muestra |
|---|---|
| `/` | Índice + vista previa de los paneles de sección |
| `/login` | Iniciar sesión (tipo de cuenta Organización/Persona) |
| `/actualizar-password` | Actualice su contraseña (primer inicio de sesión) |
| `/recuperar` → `/recuperar/verificar` → `/recuperar/nueva` | Flujo de recuperación en 3 pasos |
| `/recuperada` | Confirmación "Contraseña actualizada" |
| `/empleados` | Paso 5: paneles de alta de empleados (tablas con selección) |
| `/validacion` | Estado de validación: anillo, barras y checklist de requisitos |

El toggle de tema (arriba a la derecha) alterna light/dark vía `next-themes` (`.dark` en `<html>`).

## Tema y componentes

- `app/globals.css` — tokens del tema (`background`, `card`, `primary`, `brand`,
  `muted`, `border`, `ring`, `field`, `success`, `warning`, …) en `:root` y `.dark`,
  mapeados a utilidades con `@theme inline`. Los webcomponents de shadcn heredan
  el estilo automáticamente; `components/ui/input.tsx` y el variant `outline` de
  `button.tsx` fueron ajustados para usar `bg-field`/borde del tema.
- `components/panel.tsx` — `Panel` (secciones anchas: `title`, `description`,
  `meta`, `actions`, `children`, `footer`), `StepHeader`, `EmptyState`.
- `components/data-table.tsx` — `DataTable<T>` genérica por columnas, con
  selección por checkbox (controlada o interna) y columna de acciones.
  `components/employees/employee-table-panel.tsx` la usa tal cual (con datos
  o en estado vacío) y `components/status-pill.tsx` pinta los estatus.
  El `...` de cada fila y el `Abrir` de la sección de altas son
  `DropdownMenu` de shadcn con opciones genéricas (ver detalle/editar/
  copiar número/eliminar y las vías de alta), ajustables por callbacks
  (`onView`, `onEdit`, `onDelete`, `onPrimaryAction`).
- `components/validation-status-panel.tsx` + `components/progress-ring.tsx` —
  resumen de avance (anillo n/total, barras segmentadas) y checklist de
  requisitos con check/círculo, todo derivado de la prop `items`.
- `components/auth/` — `AuthPanel`/`BackLink` y las pantallas de acceso listas para
  conectar (`onSubmit`, `onVerify`, `onResend`…).
- Agregar más componentes de shadcn: `npx shadcn@latest add <nombre>` — ya toman el tema.
