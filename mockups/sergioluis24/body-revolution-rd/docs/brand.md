# Marca — Body Revolution RD

> Dirección elegida: **A · La ficha de rutina** (2026-12-26). Mezclas o ajustes pedidos: **+ el sello giratorio de B** como segundo recurso, solo en el hero y junto al teléfono del cierre.

## Concepto
La página como la hoja de rutina que te da el entrenador el primer día: alguien la escribió para ti.

## Rasgo distintivo

**1. Casillas de seguimiento (principal).** Filas de casillas cuadradas, como las series de una rutina (3 × 12), con un trazo de lápiz que las marca.
- **Dónde:**
  - en la ficha de rutina que pisa el collage del hero («Día 1»);
  - junto a cada opción de «Elige tu punto de partida» (la elegida se marca);
  - en los 3 pasos de la primera visita (se marcan al llegar a cada paso).
- **Dónde no:** en listas largas, en el FAQ ni como decoración de fondo.
- **Cómo:** cada casilla es un `<span>` de 18px con borde de 2px en `primary`. El trazo es un SVG en línea con un solo `path` que imita un lápiz (< 0,5 KB), en `accent`. Es decorativo (`aria-hidden`): la información va siempre en texto.
- **Motion:** las casillas se marcan una a una al entrar en pantalla, con un trazo de 180ms escalonado 60ms (`stroke-dashoffset`, IntersectionObserver, una sola vez). Con reduced motion aparecen ya marcadas.

**2. Sello giratorio (secundario, de la dirección B).** Un círculo con el texto «BODY REVOLUTION RD · GENERAL CABRERA 37 · SANTIAGO ·» y unas casillas marcadas en el centro.
- **Dónde:** solo dos veces: en la esquina del collage del hero (120px) y junto al teléfono del cierre (88px).
- **Cómo:** SVG con `textPath` (< 1 KB), texto en `primary` sobre `surface`. Es decorativo (`aria-hidden`): la dirección y el nombre ya están en texto.
- **Motion:** una vuelta cada 24s, lineal, solo con `transform: rotate` (compositor). Se pausa fuera de pantalla (`animation-play-state` con IntersectionObserver) y queda quieto con reduced motion.

## Paleta (semilla para design-tokens)

| Rol | Valor | Uso |
|---|---|---|
| bg | `#F3EFE6` | Fondo general (papel crudo) |
| surface | `#FFFDF8` | La ficha de rutina, tarjetas y formulario |
| text | `#1C211E` | Texto principal (14.23:1 sobre bg) |
| muted | `#555C56` | Texto secundario (6.00:1 sobre bg) |
| primary | `#1F5140` | Verde pino: casillas, enlaces, botón secundario, sello y bloques de marca |
| on-primary | `#FFFFFF` | Texto sobre primary (9.09:1) |
| accent | `#F08A3C` | Mandarina: botón de llamar, trazo de las casillas, opción elegida |
| on-accent | `#1C211E` | Texto sobre accent (6.54:1) |
| border | `#DCD5C6` | Separadores, líneas de la ficha y bordes |

Identidad existente respetada: no aplica (no hay logo ni colores publicados). El logo es texto en Young Serif hasta que el cliente envíe el suyo; queda en la sección 7 de la propuesta.

## Tipografía
- **Display:** Young Serif: peso 400 (es su único peso), en titulares, el teléfono grande y el nombre de la marca; tracking −1 %, interlineado 1.05–1.1. Sin cursivas.
- **Cuerpo:** Familjen Grotesk: pesos 400 y 600 (variable); 17px en cuerpo (16px mínimo en móvil), interlineado 1.6. Botones en 600, sin mayúsculas sostenidas. Las etiquetas de la ficha («Día 1», «3 × 12») van en 600 con cifras tabulares.
- **Carga:** self-hosted con `@fontsource/young-serif` y `@fontsource-variable/familjen-grotesk`, las dos precargadas en `index.html`.

## Imagen
- **Estilo:** fotos cercanas y reales de un gimnasio de barrio: manos en la barra, un entrenador corrigiendo una postura, la sala con luz natural. Gente normal, de edades distintas. Nada de modelos posando ni de torsos sin cabeza.
- **Collage del hero:** 3 fotos de proporciones distintas (vertical alta, cuadrada y apaisada) que se solapan un poco. Encima, la ficha de rutina; en una esquina, el sello.
- **Fuentes:** fotos libres de Unsplash o Pixabay (autorizadas por el usuario el 2026-12-26) mientras llegan las del cliente. Todo va a `CREDITS.md`.
- **Términos de búsqueda:** "personal trainer spotting", "gym dumbbells hands", "local gym weights", "woman training gym coach", "older man gym training".

## Estructura
- **Menú: isla flotante** (`nav/NavIsla`): una píldora centrada que se compacta al bajar, con «Llamar» siempre visible.
- **Hero:** collage asimétrico de 3 fotos con la ficha de rutina encima (Día 1, con casillas) y el sello en una esquina. El titular va a la izquierda en Young Serif grande.
- **Servicios:** «Elige tu punto de partida» (4 opciones con casilla; la elegida muestra la primera semana y arma el mensaje), seguido de un **bento** con las áreas del gimnasio (`extras/Bento`).
- **Primera visita:** **tarjetas apiladas** en 3 pasos (`extras/TarjetasApiladas`), con casillas que se marcan.
- **Cierre:** **formulario corto** (nombre, objetivo y hora preferida) que arma la llamada o el WhatsApp, junto a la dirección, el teléfono grande y el sello. Pie claro.
- **Diferencia con los mockups hermanos:**
  - **Olympic Gym** (barra doble con barra de acciones, banda de foto con carriles, tarjetas con scroll, mapa con horario): no comparte ninguna pieza.
  - **Elite Gym** (índice lateral, foto a sangre con tarjeta coral, selector de nivel con acordeón, bloque amarillo de dirección): no comparte ninguna pieza. El selector de objetivo es otro componente, sin acordeón.
  - **Dentales** (barra clásica, hero partido, cierre en banda `primary`): ninguna pieza en común.
  - **Dominican Barbershop02** (menú a pantalla completa, hero de noche a sangre, carta con marquesina): comparte **solo el cierre** con formulario que arma el mensaje, que la regla permite. Aquí la composición cambia: el formulario va junto al teléfono grande en Young Serif y el sello, sobre fondo claro y con pie claro; allí el pie es oscuro.
  - **Tipografía y color:** Young Serif, Familjen Grotesk y el pino con mandarina no aparecen en ningún otro mockup del repo.

## Forma
- **Radio base:** 6px en botones, tarjetas y la ficha; 2px en las casillas; las fotos del collage sin radio; la isla del menú y el sello, redondos.
- **Bordes y sombras:** borde de 1px en `border` en tarjetas y formulario. Sombra solo en la isla del menú y en la ficha que pisa el collage.

## Motion
- **Microinteracciones:** 150ms ease-out. El botón de llamar sube 2px al pasar el ratón.
- **Entradas:** solo las casillas (trazo escalonado) y los h2 de sección (aparición corta de 250ms). El collage no se anima.
- **Sello:** una vuelta cada 24s; se pausa fuera de pantalla.
- **Reduced motion:** casillas ya marcadas, sello quieto, sin desplazamientos.

## Anti-patrones del sector (ui-ux-pro-max)
- Diseño estático, sin nada con lo que interactuar: aquí lo resuelve el selector de punto de partida.
- Rejilla de 4–6 tarjetas iguales con icono (el patrón «Feature-Rich Showcase» del sector): aquí va un bento con fotos y tamaños distintos.
- La paleta morada de «membresías» y Barlow Condensed, el promedio del sector.
- Contadores inventados («+500 miembros»): solo datos confirmados.

## Por qué esta dirección
El brief dice que el principiante teme no saber qué hacer y que el lema del gimnasio es «algo más que un gimnasio». La ficha de rutina convierte las dos cosas en una imagen: alguien te arma la rutina. El sello aporta la energía del nombre «Revolution» y fija la dirección como recuerdo, y ningún gimnasio del centro comparte con esta página ni estructura, ni colores, ni letra.
