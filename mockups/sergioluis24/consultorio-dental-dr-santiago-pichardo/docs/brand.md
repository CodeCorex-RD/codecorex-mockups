# Marca — Consultorio Dental Dr. Santiago Pichardo

> Dirección elegida: **A · Consulta de autor** (2026-12-14). Mezclas o ajustes pedidos: ninguno.

## Concepto
Un consultorio con nombre y apellido: la página se lee como el perfil de un buen profesional, sereno y seguro.

## Rasgo distintivo
**El retrato con la silueta del diente.** La foto del doctor se recorta con la misma curva del diente de su logo (corona redondeada arriba, dos raíces abajo).
- Dónde: el retrato del hero y, más pequeño (≈96px), junto a la firma de la sección «Le atiende el Dr. Pichardo». Es el **único** sitio de la página con esa forma: ni iconos, ni tarjetas, ni separadores la repiten.
- Cómo: un `<clipPath clipPathUnits="objectBoundingBox">` SVG inline (un solo `path`, < 1 KB) definido una vez y aplicado con `clip-path: url(#silueta-diente)` a un `<img>` con `object-fit: cover`. Escala con la imagen. Se dibuja a partir del contorno del logo; hasta tener el vector, una aproximación fiel a mano.
- Un trazo fino de 1px en `primary`, desplazado 12px detrás del retrato (la misma silueta en contorno), da profundidad sin sombra. Decorativo: `aria-hidden="true"`.
- Motion: el retrato entra con un fundido de opacidad (300ms, ease-out), sin desplazamiento ni escala. Con `prefers-reduced-motion: reduce` aparece ya visible.
- **No usar:** subrayado-sonrisa ni fila de datos en el hero (Dentisalud), encuadre clínico en esquinas ni fotos a sangre del equipo (Centro Dental Especializado).

## Paleta (semilla para design-tokens)

| Rol | Valor | Uso |
|---|---|---|
| bg | `#F7F9FB` | Fondo general |
| surface | `#FFFFFF` | Tarjetas, bloques y bandas alternas |
| text | `#0E1A24` | Texto principal (16.69:1 sobre bg) |
| muted | `#4A5866` | Texto secundario (6.91:1 sobre bg) |
| primary | `#0B6EA6` | Azul de la marca: botones, enlaces, contorno del retrato |
| on-primary | `#FFFFFF` | Texto sobre primary (5.53:1) |
| accent | `#46C1B0` | Turquesa de la marca: CTA de WhatsApp y detalles mínimos |
| on-accent | `#0E1A24` | Texto sobre accent (7.98:1) |
| border | `#DCE3EA` | Separadores de 1px |

Identidad existente respetada: el azul y el turquesa del logo y del banner actual. El azul de los títulos (`#1187C5`, 3.97:1) se oscurece a `#0B6EA6` para que también se lea en texto pequeño (5.53:1). El turquesa se conserva, pero el texto sobre él pasa a oscuro: el blanco daría 2.21:1, el mismo fallo del botón actual. El verde oliva de los botones y del pie se retira: no forma parte del logo y falla el contraste. El logo se usa tal cual; pedir el vector.

## Tipografía
- **Display:** Instrument Serif: peso 400 (y cursiva 400 para una palabra destacada como mucho por titular); titulares grandes, el nombre del doctor y la firma; tracking −1 %, interlineado 1.05–1.1. Solo a partir de ~28px: en tamaños pequeños no se usa.
- **Cuerpo:** Manrope: pesos 400 y 700; 17px en cuerpo (16px mínimo en móvil), interlineado 1.6, líneas de 60–72 caracteres. Botones en 700, sin mayúsculas sostenidas. Cifras tabulares en el horario.
- Carga: self-hosted con @fontsource (`@fontsource/instrument-serif` 400 normal + italic, `@fontsource-variable/manrope`), `font-display: swap` y precarga de Instrument Serif 400 y Manrope en `index.html`.

## Imagen
- Estilo: retratos reales del doctor con luz suave y fondo limpio; el doctor atendiendo; la recepción blanca. Encuadres con aire, sin filtros ni lavados. Las fotos del cliente van en contenedores con radio de 6px, salvo el retrato con la silueta.
- Fuentes permitidas: fotos del cliente (preferentes; las de «Nuestro Equipo» y los casos con nombres falsos son de stock de la plantilla y **no se usan**). Unsplash solo para detalles clínicos. Todo se anota en `CREDITS.md`.
- Términos de búsqueda: "dental implant model", "calm dental clinic", "dentist hands detail".

## Forma
- Radio base: 6px en botones, campos, tarjetas y fotos · la silueta del diente solo en los retratos.
- Bordes y sombras: separadores de 1px en `border`; sin sombras, salvo una muy suave en el botón flotante de WhatsApp en móvil. Mucho aire entre secciones (ritmo editorial).

## Motion
- Microinteracciones: 160ms ease-out (color de botones, subrayado de enlaces que crece desde la izquierda).
- Entradas: reveals suaves de 300ms ease-out (opacidad + 8px) en titulares y bloques; el retrato solo con fundido. IntersectionObserver, nunca ligados al scroll.
- Reduced motion: sin reveals ni fundidos; todo visible desde el inicio.

## Anti-patrones del sector (ui-ux-pro-max)
- «Poor imagery»: ninguna foto de stock en el lugar del doctor, su equipo o sus pacientes.
- «No testimonials»: la prueba social va antes del CTA final, solo con datos verificables (Facebook 100 % recomendado; nota de Google cuando se confirme).
- Paleta media del sector y Inter con CTA «vibrant» genérico: descartados.

## Por qué esta dirección
En implantes y estética el paciente elige a una persona. El gran activo del consultorio es el doctor y sus dos décadas de práctica, y el sitio actual lo diluye con un equipo falso. La silueta de su propio logo convierte su retrato en marca, y la serif editorial da a la página el tono de un perfil profesional, no de una plantilla de clínica.
