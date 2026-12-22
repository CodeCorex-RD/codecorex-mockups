# Marca — Consultorio Dental Dr. Santiago Pichardo

> Dirección elegida: **A · Consulta de autor** (2026-12-14). Mezclas o ajustes pedidos: ninguno.

## Concepto
Un consultorio con nombre y apellido: la página se lee como el perfil de un buen profesional, sereno y seguro.

## Rasgo distintivo
**Retrato en silueta de diente:** el retrato del doctor recortado con una silueta de diente inspirada en el de su logo (corona redondeada y dos raíces).
- Dónde: solo en el hero (grande) y en la sección «Le atiende el Dr. Pichardo» (pequeño, junto a su nombre). Ninguna otra imagen lleva esa forma.
- Cómo: un `clipPath` SVG con `clipPathUnits="objectBoundingBox"` (un solo `path`, < 1 KB) aplicado con `clip-path: url(#diente)`, y un contorno turquesa fino desplazado detrás (el mismo path en `stroke`) que da profundidad.
- Motion: el retrato aparece con un fundido (300ms); con reduced motion, ya visible.
- El logo **no se redibuja**: la silueta es una forma decorativa propia. En la barra el nombre va en texto, como en su sitio actual, hasta tener el logo en vector.
- **No usar:** subrayados dibujados (Dentisalud), esquinas de encuadre (Centro Dental Especializado), fila de cifras en el hero.

## Paleta (semilla para design-tokens)

| Rol | Valor | Uso |
|---|---|---|
| bg | `#F7F9FB` | Fondo general (blanco frío) |
| surface | `#FFFFFF` | Tarjetas y bloques |
| text | `#0E1A24` | Texto principal |
| muted | `#4A5866` | Texto secundario |
| primary | `#0B6EA6` | Enlaces, botones secundarios, bandas de marca |
| on-primary | `#FFFFFF` | Texto sobre primary |
| accent | `#46C1B0` | CTA de WhatsApp y contorno del retrato |
| on-accent | `#0E1A24` | Texto sobre accent |
| border | `#DCE3EA` | Separadores |

Identidad existente respetada: el azul de su web (`#1187C5`) se oscurece a `#0B6EA6` para que el texto blanco y los enlaces pequeños se lean bien (el original da 3,97:1 sobre blanco). El turquesa sale del degradado de su banner y del logo del uniforme. El **verde oliva del sitio actual se retira**: viene de la plantilla, no de su logo.

## Tipografía
- **Display:** Instrument Serif: peso 400 (y cursiva para una palabra clave por titular, como el nombre del doctor); titulares grandes con interlineado 1.05 y tracking −1 %. Solo a partir de 28px: en tamaños pequeños es demasiado estrecha.
- **Cuerpo:** Manrope: pesos 400 y 700 (variable); 17px en cuerpo, 16px mínimo en móvil, interlineado 1.6. Botones en 700, sin mayúsculas sostenidas.
- Carga: self-hosted con @fontsource (Instrument Serif 400 normal e itálica; Manrope variable), con **precarga** de Instrument Serif 400 y Manrope.

## Imagen
- Estilo: fotos reales del doctor (retrato con uniforme negro de la Clínica Corominas, retrato en blanco y negro, el doctor atendiendo), luz suave, sin filtros. El caso real de antes/después de dientes anteriores.
- Fuentes permitidas: fotos del cliente; Unsplash solo para detalles clínicos neutros. **Nunca** las fotos de stock de la plantilla actual (equipo, casos "Samantha J.", sonrisas de mujeres, recepción de 2017). Todo en `CREDITS.md`.
- Términos de búsqueda (respaldo): "dental implant model", "calm dental clinic".

## Forma
- Radio base: 6px en botones, tarjetas y campos · 0 en fotos rectangulares · la silueta de diente solo en el retrato.
- Bordes y sombras: líneas de 1px en `border`; una sola sombra suave en la tarjeta del doctor.

## Motion
- Microinteracciones: 160ms ease-out (hover de botones y enlaces).
- Entradas: reveals suaves de 300ms ease-out con IntersectionObserver; el retrato con fundido.
- Reduced motion: todo visible desde el inicio, sin fundidos.

## Anti-patrones del sector (ui-ux-pro-max)
- Imágenes pobres o de stock en lugar del equipo y los pacientes: solo fotos reales.
- Sin testimonios: la nota y la recomendación reales van a la vista; citas solo cuando el cliente las autorice.

## Por qué esta dirección
En implantes y estética el paciente elige a una persona, y el gran activo del consultorio es el doctor con dos décadas de práctica. El sitio actual lo diluye con un equipo y casos falsos; esta dirección lo pone en el centro y convierte la forma de su logo en un marco exclusivo para él.
