# Marca — Centro Dental Especializado

> Dirección elegida: **C · Desde 1982** (2026-12-13). Ajuste pedido: el rasgo de cifras grandes se sustituye por el **encuadre clínico**, para que el mockup no se parezca a Dentisalud (que ya usa una fila de datos en el hero y un subrayado-sonrisa).

## Concepto
El primer centro dental de Santiago, contado con la seguridad de quien lleva más de cuarenta años haciéndolo bien.

## Rasgo distintivo
**Encuadre clínico:** cuatro marcas de esquina finas en verde de la marca, como el visor de una cámara intraoral o el marco de una radiografía.
- Dónde: foto del hero, retratos del equipo, foto del laboratorio, comparador de casos y la tarjeta de la sucursal seleccionada. No en todas las imágenes: solo en las que «examinamos».
- Cómo: un componente `<Encuadre>` con 4 pseudo-elementos o un SVG de 4 trazos en L (< 1 KB), `stroke` 2px en `accent`, separadas 8px del borde de la imagen. Escala con la imagen.
- Motion: las esquinas se trazan una vez al entrar (300ms, ease-out, con `.is-visible`). Con `prefers-reduced-motion: reduce` aparecen ya dibujadas.
- Es decorativo: `aria-hidden="true"`.
- **No usar:** cifras gigantes como elemento gráfico, fila de datos bajo el titular ni subrayados dibujados (son recursos de Dentisalud). Los datos (1982, 16, 11, 4,7) van en el texto, a tamaño de lectura.

## Paleta (semilla para design-tokens)

| Rol | Valor | Uso |
|---|---|---|
| bg | `#FFFFFF` | Fondo general |
| surface | `#F2F6FA` | Bandas alternas, tarjetas y bloques |
| text | `#0F2233` | Texto principal (azul marino de los uniformes) |
| muted | `#4D5C69` | Texto secundario |
| primary | `#0079C1` | Azul de la marca: enlaces, botones secundarios, bandas de marca |
| on-primary | `#FFFFFF` | Texto sobre primary (4.66:1) |
| accent | `#8FC643` | Verde de la marca: CTA de WhatsApp y encuadre clínico |
| on-accent | `#0F2233` | Texto sobre accent (7.96:1) |
| border | `#D8E1E9` | Separadores finos |

Identidad existente respetada: el azul `#0079C1` y el verde `#8FC643` del logo y del tema actual se usan **exactos**. El cambio está en el texto del botón: oscuro en vez de blanco, porque el blanco sobre ese verde da 2.03:1 (el P0 del sitio actual) y el oscuro, 7.96:1. Para enlaces de texto pequeño sobre `surface`, `design-tokens` oscurece el azul lo justo para superar 4.5:1. El logo se usa tal cual; pedir el vector.

## Tipografía
- **Display:** Zilla Slab: peso 600 (y 500 en subtítulos); titulares de sección y nombres del equipo; tracking −1 %, interlineado 1.1. Continúa la Roboto Slab del sitio actual, con más carácter.
- **Cuerpo:** Public Sans: pesos 400 y 600; 17px en cuerpo (16px mínimo en móvil), interlineado 1.6, líneas de 60–72 caracteres. Botones en 600, sin mayúsculas sostenidas.
- Carga: self-hosted con @fontsource (Zilla Slab 500/600, Public Sans variable), `font-display: swap` y **precarga de las dos** en `index.html`.

## Imagen
- Estilo: fotos reales a sangre (fachada azul y verde de E. León Jimenes, equipo con uniforme azul marino, consultorios, laboratorio), encuadres amplios, luz natural, sin filtros ni lavados blancos. Retratos del equipo recortados igual.
- Fuentes permitidas: fotos del cliente (preferentes), Unsplash y vídeo de Pixabay de respaldo. Todo se anota en `CREDITS.md`.
- Términos de búsqueda: "dental laboratory crown", "intraoral scanner", "modern dental clinic interior", "orthodontist teen smile".

## Forma
- Radio base: 2px en botones y campos · 0 en fotos y bandas · 4px en tarjetas.
- Bordes y sombras: separadores de 1px en `border`; sin sombras, salvo el panel de detalle de servicio (sombra suave).

## Motion
- Microinteracciones: 180ms ease-out (hover de botones con desplazamiento de 1px, subrayado de enlaces).
- Entradas: reveals pausados de 400ms ease-out en titulares y bloques; encuadre clínico 300ms. IntersectionObserver, nunca ligados al scroll.
- Reduced motion: sin reveals ni trazado; todo visible desde el inicio.

## Anti-patrones del sector (ui-ux-pro-max)
- Mapa ausente: cada sucursal lleva enlace a Google Maps y dirección completa.
- Reseñas escondidas: la nota 4,7 va en el hero y en la sección de opiniones, no solo dentro del mapa.
- Paleta media del sector (verde + CTA naranja, azul cielo) e Inter en todo: descartadas.

## Por qué esta dirección
Su mayor diferencial (primer centro dental de Santiago, primer laboratorio propio de la ciudad, escaneo intraoral e impresión 3D) es justo lo que ningún competidor puede decir y hoy está enterrado en el pie. El encuadre clínico convierte esa precisión en lenguaje visual, y la slab mantiene la continuidad con la imagen que sus pacientes ya conocen.
