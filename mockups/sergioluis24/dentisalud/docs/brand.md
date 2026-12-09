# Marca — Dentisalud

> Dirección elegida: **A · Consulta de familia** (2026-12-06). Mezclas o ajustes pedidos: ninguno.

## Concepto
La clínica de toda la vida del barrio, cálida y con nombre propio, donde la doctora le conoce.

## Rasgo distintivo
Un **subrayado en forma de sonrisa**: un arco SVG dibujado a mano (un solo `path`, < 1 KB) bajo la palabra clave de cada titular de sección, en color `accent`. La misma curva, más ancha y fina, hace de separador entre secciones.
- Se dibuja una vez al entrar en pantalla (`stroke-dasharray`/`stroke-dashoffset`, 600ms ease-out).
- Con `prefers-reduced-motion: reduce` aparece ya dibujado, sin animación.
- Es decorativo: `aria-hidden="true"`; la palabra subrayada no depende de él para entenderse.
- Repite la curva de la sonrisa del logo (diente con el pulgar arriba).

## Paleta (semilla para design-tokens)

| Rol | Valor | Uso |
|---|---|---|
| bg | `#FBF7F1` | Fondo general (crema cálido) |
| surface | `#FFFFFF` | Tarjetas y bloques |
| text | `#1E2A2B` | Texto principal |
| muted | `#56605F` | Texto secundario |
| primary | `#0E6E6D` | Botones secundarios, enlaces, bloques de marca |
| on-primary | `#FFFFFF` | Texto sobre primary |
| accent | `#E8704A` | Solo CTA de WhatsApp y el subrayado-sonrisa |
| on-accent | `#1E1410` | Texto sobre accent |
| border | `#E8DFD2` | Separadores y bordes |

Identidad existente respetada: el turquesa de la marca (`#1FB8B8`) se conserva **oscurecido** como `primary` (`#0E6E6D`), porque el original con texto blanco da 2.44:1 y no cumple AA. El turquesa original puede usarse solo como color decorativo (fondos grandes de ilustración, el logo) sin texto encima. El logo actual se usa tal cual: no se redibuja; pedir el vector al cliente.

## Tipografía
- **Display:** Fraunces: peso 600 con eje SOFT 100 y opsz alto; titulares de sección y números grandes (teléfono, precios); tracking −2 %, interlineado 1.05–1.15.
- **Cuerpo:** Figtree: pesos 400 y 600; 17px en cuerpo, 16px mínimo en móvil, interlineado 1.6. Botones en 600, **sin mayúsculas sostenidas**.
- Carga: self-hosted vía @fontsource (Vite), `font-display: swap`; solo los pesos usados (Fraunces 600 variable, Figtree 400/600).

## Imagen
- Estilo: fotos reales de las doctoras, la recepción y los consultorios; luz cálida, encuadres medios, sin recortes de fondo ni filtros fríos. Retratos del equipo con el mismo encuadre.
- Fuentes permitidas: fotos del cliente (preferentes, con permiso), Unsplash y Pexels de respaldo. Todo se anota en `CREDITS.md`.
- Términos de búsqueda: "dentist smiling patient", "dental clinic reception warm", "child dentist checkup", "dental braces smile".

## Forma
- Radio base: 12px en tarjetas y fotos · botones en píldora (999px). La curva del rasgo repite la idea de redondez.
- Bordes y sombras: borde de 1px `border` en tarjetas; sin sombras salvo el menú móvil y la barra fija de WhatsApp en móvil.

## Motion
- Microinteracciones: 150ms ease-out (hover y foco de botones, desplazamiento de 2px).
- Entradas: 250ms ease-out solo en titulares de sección; el subrayado se dibuja en 600ms. Nada más aparece con fade-up.
- Reduced motion: se desactivan las entradas y el dibujo del subrayado (se muestra el estado final).

## Anti-patrones del sector (ui-ux-pro-max)
- No map: incluir ubicación con mapa estático + enlace "Cómo llegar" (el mapa incrustado actual está roto).
- Hidden reviews: la nota 4.8 ★ con 182 reseñas va en el hero, no escondida.
- Contacto escondido o solo en formulario: WhatsApp y teléfono visibles en el hero y en barra fija en móvil.
- Precios ocultos: precios orientativos publicados (con fecha y "validar").
- Paleta genérica del sector (verde + naranja, Inter en todo) y Poppins/Montserrat como display: descartadas.

Notas de UX de ui-ux-pro-max para la implementación:
- Patrón `hero-testimonials-cta`: CTA en el hero (fijo en móvil) y repetido tras los testimonios; prueba social antes del CTA. Si hay carrusel de testimonios: controles anterior/siguiente, pausa, teclado y sin rotación con reduced-motion.
- Formularios: label visible en cada campo, enviar siempre activo (se valida al pulsar), errores junto al campo.

## Por qué esta dirección
El logo de Dentisalud ya es un diente simpático con el pulgar arriba y el brief habla de odontología familiar, trato cálido y usted: la marca es cercana y el sitio debe parecerlo. Los competidores se venden con infraestructura; Dentisalud tiene siete doctoras con nombre y 4.8 ★, así que el protagonismo es de las personas. El coral reservado al WhatsApp separa el CTA de todo lo turquesa y lo hace imposible de perder.

## Ajuste del 2026-12-09 (pedido del equipo)

Más turquesa característico de la clínica y menos naranja:
- `accent` pasa de coral `#E8704A` al turquesa original `#1FB8B8`, con texto oscuro encima (`on-accent`, 7.03:1). El blanco sobre ese turquesa da 2.44:1 y no se usa.
- Neutros: de crema cálido a blanco frío teñido de turquesa (`bg` oklch(97.8% 0.010 195)).
- El subrayado-sonrisa, las estrellas y los botones de WhatsApp quedan en turquesa.
- Hero: panel con degradado turquesa → `primary` detrás de la foto (fondo transparente) y degradado de transparente a negro abajo, que funde el corte inferior con la ropa negra de las doctoras.
- Todos los pares de `tokens.css` siguen en AA (`contrast.mjs`).
