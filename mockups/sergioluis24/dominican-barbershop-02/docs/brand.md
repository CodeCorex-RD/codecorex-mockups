# Marca — Dominican Barbershop02

> Dirección elegida: **A · Neón de la marginal** (2026-12-15). Mezclas o ajustes pedidos: ninguno.

## Concepto
La barbería como se ve de noche desde la autopista: local negro, luces LED y el letrero encendido.

## Rasgo distintivo
**Franja de poste de barbero:** rayas diagonales rojo, blanco y azul, como el poste giratorio de la puerta y como los colores de la bandera del logo.
- Dónde: separador entre secciones (6px de alto, a todo el ancho), marco del botón principal de WhatsApp al pasar el cursor o con foco, y remate superior de la tarjeta de cada barbero. En el hero, una versión vertical de 10px junto al titular. No se usa como fondo de bloques ni detrás de texto.
- Cómo: `repeating-linear-gradient(135deg, accent 0 10px, #F4F1EC 10px 20px, primary 20px 30px, #F4F1EC 30px 40px)` en un `<span aria-hidden="true">` o en un pseudo-elemento. 0 KB de imagen.
- Motion: solo la franja del hero «gira»: anima `background-position` en bucle (8s, lineal) **mientras está en pantalla** (IntersectionObserver). Con `prefers-reduced-motion: reduce` queda quieta. El resto de franjas son estáticas.
- Es decorativo: `aria-hidden="true"`. No transmite información.
- **No usar:** subrayado-sonrisa, fila de datos bajo el titular (Dentisalud), esquinas de encuadre (Centro Dental Especializado), silueta de recorte (Pichardo). Tampoco glow de neón en el texto del cuerpo: el brillo (`text-shadow` suave en `accent`) se reserva a una palabra del titular del hero como mucho.

## Paleta (semilla para design-tokens)

| Rol | Valor | Uso |
|---|---|---|
| bg | `#0E0D10` | Fondo general (negro cálido, no #000) |
| surface | `#18171C` | Tarjetas, bandas alternas y menú |
| text | `#F4F1EC` | Texto principal (blanco hueso) |
| muted | `#ABA6A1` | Texto secundario |
| primary | `#5C8FE0` | Azul de la bandera aclarado: enlaces, botones secundarios, franja |
| on-primary | `#0E0D10` | Texto sobre primary |
| accent | `#D3182F` | Rojo del logo: CTA de WhatsApp, franja y una palabra del hero |
| on-accent | `#FFFFFF` | Texto sobre accent |
| border | `#2C2A31` | Separadores y bordes de 1px |

Identidad existente respetada: el rojo y el azul del logo (bandera dominicana) y el negro del local. Los valores son **estimados** a partir de la foto de perfil de Instagram: con el logo en vector, `design-tokens` los ajusta. El azul original de la bandera (`#002D62`) no se lee sobre negro, así que se usa aclarado (`#5C8FE0`) para texto y enlaces; el azul oscuro puede aparecer solo como color decorativo. El logo se usa tal cual, sin redibujar; pedir el vector.

## Tipografía
- **Display:** Antonio: peso 700, en mayúsculas; titulares de sección, precios y apodos de los barberos; tracking +1 %, interlineado 0.95–1.0. Solo a partir de ~24px.
- **Cuerpo:** Instrument Sans: pesos 400 y 600; 17px en cuerpo (16px mínimo en móvil), interlineado 1.6, líneas de 60–72 caracteres. Botones en 600, sin mayúsculas sostenidas. Cifras tabulares en precios y horario.
- Carga: self-hosted con @fontsource (`@fontsource/antonio` 700, `@fontsource-variable/instrument-sans`), `font-display: swap` y precarga de las dos en `index.html`.

## Imagen
- Estilo: el local de noche (techo de hexágonos LED, espejos de arco, letrero de neón, poste), retratos de los barberos con luz dura lateral y cortes en primer plano. Contraste alto, grano leve, sin filtros de color ni duotonos. Fotos a sangre en el hero y en «El local».
- Fuentes permitidas: fotos y vídeos del cliente (preferentes, con permiso; hoy solo en su Instagram), Unsplash y Pexels de respaldo. Todo se anota en `CREDITS.md`.
- Términos de búsqueda: "barbershop neon night", "barber fade close up", "barber chair dark interior", "barber straight razor beard".

## Estructura
Fijada al maquetar (2026-12-22). Se eligió así para no repetir ninguna pieza de los mockups hermanos:
- **Menú: a pantalla completa** (`nav/NavOverlay`, del catálogo). Barra mínima transparente sobre el hero oscuro, y un botón «Menú» que abre una capa con los enlaces grandes en Antonio y el contacto al lado. Son 6 secciones, lo que encaja con el arquetipo.
- **Hero:** el local de noche a sangre, con el titular en mayúsculas condensadas y la franja de poste vertical junto al titular.
- **Servicios:** carta de precios (`Services` `menu`) y, encima, una marquesina de especialidades (`extras/Marquesina`, del catálogo).
- **Cierre:** formulario corto que arma el mensaje de reserva (nombre, servicio, barbero, día), y pie oscuro.
- **Diferencia con los hermanos:**
  - Los dentales usan barra clásica, hero partido y cierre en banda `primary`.
  - Olympic Gym usa barra doble, titular a todo el ancho con foto debajo, tarjetas con scroll-snap y cierre con mapa.
  - Aquí cambian las cuatro piezas.

## Forma
- Radio base: 2px en botones y campos · 0 en fotos y bandas · tarjetas con borde de 1px.
- Bordes y sombras: separadores de 1px en `border`; sin sombras. Lo elevado (menú móvil, botón flotante de WhatsApp) se distingue con `surface` y borde, no con sombra.

## Motion
- Microinteracciones: 150ms ease-out (hover de botones con un leve aumento de brillo; foco visible con anillo de 2px en `primary`).
- Entradas: 250ms ease-out, solo titulares de sección y CTA (opacidad + 8px). La franja del hero gira en bucle mientras está visible.
- Reduced motion: sin entradas ni giro de la franja; todo aparece ya en su sitio.

## Anti-patrones del sector (ui-ux-pro-max)
- Sin mapa: la ubicación «entrando por la marginal» necesita mapa y cómo llegar.
- Reseñas escondidas: si el cliente aporta reseñas, van visibles cerca del CTA.
- Además (anti-genérico): nada de estética cyberpunk (glitch, scanlines, verde matrix) ni glow en todos los textos; el neón es un acento, no el estilo.

## Por qué esta dirección
El local ya es negro con LED y neón, y la página lo continúa en vez de inventar otra estética: quien llega desde Instagram reconoce el sitio. El poste de barbero une el rubro con la bandera dominicana del logo, y el rojo de la marca queda reservado al botón de WhatsApp. Ninguna barbería de Santiago de las revisadas tiene una identidad propia en web.
