# Marca — Chiel Barber Shop

> Dirección elegida: **Oficio Nocturno en Santiago** (2026-12-16).

## Concepto

Una barbería moderna de oficio en el centro de Santiago: limpia, puntual y directa. Sin adornos recargados; transmite silla lista, navaja limpia y respeto por el tiempo del cliente.

## Rasgo distintivo

**Filete de latón y ficha de turno:** líneas finas de `1px` en latón cálido (`#D4A254`) y una insignia geométrica propia (monograma **C** con corte diagonal de navaja en SVG) que estructura cada bloque como una tarjeta de servicio clara.

## Paleta (tokens en `src/styles/tokens.css`)

| Rol | Valor | Uso |
|---|---|---|
| `bg` | `#0D0F12` | Fondo general obsidiana |
| `surface` | `#15181F` | Tarjetas, simulador y bloques principales |
| `surface-elevated` | `#1C2029` | Estados activos, tarjetas destacadas y previsualización |
| `text` | `#F4F1EA` | Texto principal marfil cálido |
| `muted` | `#A7AAB4` | Texto secundario y metadatos |
| `accent` | `#D4A254` | CTA principal, acentos de marca y precios destacados |
| `on-accent` | `#111317` | Texto oscuro sobre botones latón (alto contraste) |
| `razor` | `#C94A3D` | Detalle mínimo de oficio (punto de estado / filete sutil) |
| `whatsapp` | `#25D366` | Insignia de vista previa WhatsApp dentro del simulador |
| `border` | `#282D38` | Bordes y separadores de `1px` |

## Tipografía

- **Display:** `Oswald` (pesos 500, 600, 700), fallback `'Arial Narrow', system-ui, sans-serif`. Titulares con presencia de rótulo clásico de barbería, interlineado `1.04–1.12`.
- **Cuerpo:** `Plus Jakarta Sans` (pesos 400, 500, 600, 700), fallback `system-ui, -apple-system, sans-serif`. Tamaño base `16px`, interlineado `1.6` para lectura cómoda al aire libre en móvil.

## Forma y Motion

- **Radios:** `12px` en tarjetas principales, `8px` en controles e inputs, `999px` en filtros y chips de estado.
- **Bordes:** `1px solid var(--border)` en lugar de sombras pesadas.
- **Transiciones:** `160ms ease-out` en hover, tabs, acordeón y selección de franja horaria; se respetan las preferencias de `prefers-reduced-motion: reduce`.

## Anti-patrones evitados

- Sin enlaces externos rotos ni fotos con marca de agua: la galería de estilos usa ilustraciones vectoriales/editoriales propias y ligeras hasta incorporar fotos reales del local.
- Sin precios escondidos ni formularios que redirigen a una página en blanco: todo se resuelve en una sola vista, con confirmación simulada al instante.
- Sin scroll horizontal en móvil (`375px`) ni rutas absolutas (`/`) que rompan en GitHub Pages.
