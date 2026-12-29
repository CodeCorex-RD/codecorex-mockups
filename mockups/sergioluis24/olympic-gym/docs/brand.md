# Marca — Olympic Gym

> Dirección elegida: **A · Carril 94** (2026-12-22). Mezclas o ajustes pedidos: ninguno.

## Concepto
Un gimnasio en la Av. Las Carreras que se presenta como una pista de atletismo: carriles numerados, el rojo arcilla del tartán y luz de día.

## Rasgo distintivo
**Líneas de carril:** dos o tres líneas blancas paralelas sobre una banda del color del tartán (`accent`), con el número de carril en display ancho.
- **Dónde:**
  - En el hero, una banda que cruza la foto bajo el titular.
  - Como separador entre secciones: banda de 12px a todo el ancho, con dos líneas blancas de 2px.
  - Como número de carril de cada sección (01 Por qué, 02 Áreas, 03 Planes, 04 Empieza, 05 Horario, 06 Preguntas, 07 Visítanos), en display 800 ancho, con una línea fina debajo.
  - Como línea de salida del CTA principal: una barra blanca vertical de 3px a la izquierda del texto del botón.
- **Dónde no:** de fondo detrás de texto largo ni en todas las tarjetas.
- **Cómo:** `repeating-linear-gradient` sobre `accent` en un `<span aria-hidden="true">` o un pseudo-elemento, sin imagen (0 KB). Los números van en texto real dentro del encabezado de sección (`<span aria-hidden="true">01</span>`), así el lector de pantalla lee solo el título.
- **Motion:** las líneas del hero y la línea de salida se trazan de izquierda a derecha una vez al entrar (`scaleX` 0→1, 350ms, ease-out, con IntersectionObserver). Con `prefers-reduced-motion: reduce` aparecen ya dibujadas.
- **No usar:**
  - los anillos olímpicos ni cinco círculos entrelazados: es marca protegida del COI;
  - la franja diagonal de poste (Dominican Barbershop02);
  - el subrayado-sonrisa y la fila de datos bajo el titular (Dentisalud);
  - las esquinas de encuadre (Centro Dental Especializado);
  - la silueta de recorte (Pichardo).

## Paleta (semilla para design-tokens)

| Rol | Valor | Uso |
|---|---|---|
| bg | `#F5F1EA` | Fondo general (tiza cálida) |
| surface | `#FFFFFF` | Tarjetas, franja superior del menú y bloques |
| text | `#1A1D24` | Texto principal |
| muted | `#555A63` | Texto secundario |
| primary | `#1D3557` | Azul marino de pista: enlaces, botón secundario, franja de datos del menú, pie |
| on-primary | `#FFFFFF` | Texto sobre primary (12.36:1) |
| accent | `#B3401D` | Tartán: CTA de WhatsApp, bandas de carril y números de carril grandes |
| on-accent | `#FFFFFF` | Texto sobre accent (5.73:1) |
| border | `#DDD3C3` | Separadores y bordes de 1px |

Identidad existente respetada: no aplica. El cliente no tiene logo ni colores públicos, y la paleta sale del lugar (la avenida y la pista). El logotipo es provisional y tipográfico («OLYMPIC GYM» en Archivo 800 ancho, con una línea de carril debajo) hasta tener el del cliente. **El número de carril en `accent` solo es texto grande** (≥ 24px, 5.73:1); en tamaño de lectura se usa `text` o `primary`.

## Tipografía
- **Display:** Archivo, variable con ejes `wght` y `wdth`:
  - peso 800 con `font-stretch: 125%` (expandida) para titulares, números de carril, precios y horario;
  - tracking −2 % e interlineado 1.0–1.05;
  - cifras tabulares en precios y horario;
  - sin mayúsculas sostenidas, salvo el logotipo y las etiquetas cortas.
- **Cuerpo:** Archivo a anchura normal (100%), pesos 400 y 600, 17px (16px mínimo en móvil), interlineado 1.6 y líneas de 60–72 caracteres. Botones en 600.
- **Carga:** self-hosted con `@fontsource-variable/archivo` (archivo `wdth`, que incluye los dos ejes), `font-display: swap` y precarga en `index.html`. Una sola familia, un solo archivo.

## Imagen
- **Estilo:** fotos de día con luz natural de ventana y encuadres horizontales anchos (sala de pesas, rack, gente entrenando en movimiento). Color natural, sin filtros oscuros ni duotonos, y nada de stock de gente posando sonriente.
- **Fuentes permitidas:** la conexión de imágenes del equipo (banco o IA) como material provisional, y fotos del cliente cuando las envíe. Lo que solo puede dar el cliente (fachada, logo, su sala real) va como fondo provisional marcado. Todo se anota en `CREDITS.md`.
- **Términos de búsqueda:** "gym weights daylight", "barbell rack bright gym", "athlete training sprint", "woman lifting dumbbells window light", "running track lanes close up".

## Estructura
- **Menú: Barra doble** (`nav/NavDoble`). La franja superior en `primary` muestra «Abierto hoy · 6:00–22:00 · Av. Las Carreras 94 · (809) 612-4615» y la barra principal queda fija. En móvil se añade la **Barra de acciones** (`nav/BarraAcciones`: WhatsApp destacado, Llamar, Cómo llegar). El horario y la dirección son justo lo que hoy se contradice en los directorios.
- **Hero:** titular a todo el ancho y, debajo, una foto en banda horizontal cruzada por las líneas de carril. Indicador «Abierto ahora» calculado con el horario.
- **Servicios:** tarjetas horizontales de las áreas del gym, con scroll-snap en móvil y en rejilla en escritorio, numeradas como carriles.
- **Cierre:** mapa y horario como bloque final, sin banda de color, y pie claro (`surface`) con la marca en grande.
- **Diferencia con los mockups hermanos:**
  - Dentisalud, Centro Dental y Pichardo usan barra clásica, hero partido y cierre en banda `primary`: aquí cambian las tres piezas.
  - Dominican Barbershop02 tiene un hero a sangre de noche en modo oscuro: aquí el hero es claro, con el titular separado de la foto.

## Forma
- **Radio base:** 2px en botones y campos, 0 en fotos y bandas de carril. Esquinas rectas, como una pista.
- **Bordes y sombras:** tarjetas con borde de 1px en `border`, sin sombras. El menú fijo se separa con un borde inferior. El selector de planes marca el plan activo con borde de 2px en `primary`.

## Motion
- **Microinteracciones:** 150ms ease-out. El hover de los botones desplaza el texto 2px a la derecha, como salir del carril; el foco es visible con un anillo de 2px en `primary`.
- **Entradas:** líneas de carril y línea de salida en 350ms ease-out; titulares de sección en 250ms (opacidad + 8px). Nada más aparece con fade-up. Sin parallax.
- **Reduced motion:** sin trazado ni entradas: todo aparece en su estado final.

## Anti-patrones del sector (ui-ux-pro-max)
- **Diseño estático:** el selector de planes y el «Abierto ahora» responden al usuario.
- **Contacto y precio escondidos:** horario y contacto en la franja del menú, en el hero y en la barra de acciones; planes con precio (o `[RD$ …]` hasta tenerlo).
- **Sin mapa:** mapa y «Cómo llegar» en el cierre.
- **Paleta media del sector** (naranja energía + verde sobre gris oscuro), Barlow Condensed y el negro + rojo + mayúsculas condensadas: descartados.

## Por qué esta dirección
Sale de los dos datos reales del negocio, la avenida y el nombre, y los convierte en un lenguaje visual sin tocar la marca del COI. El fondo claro y el tartán lo separan de los gimnasios cercanos (negro y rojo) y de nuestra barbería. La barra doble responde al problema principal del brief: hoy nadie sabe con certeza si Olympic Gym está abierto ni dónde.
