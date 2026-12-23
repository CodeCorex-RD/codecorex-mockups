# Marca — Elite Gym

> Dirección elegida: **A con B · Dos niveles, buena técnica** (2026-12-23). El usuario pidió «A con B» sin detallar el reparto. Interpretación: de A, el edificio (losa, paleta, letra, forma y estructura); de B, el mensaje de técnica, el arco de ángulo y el acordeón por necesidad.

## Concepto
La página es el edificio: se baja del nivel 2 al nivel 1 y se sale a la calle San Luis. En cada planta manda la misma idea: técnica primero, peso después.

## Rasgo distintivo
**La losa:** franja coral (`primary`) de 24px con canto amarillo (`accent`) de 6px, como la fachada.
- **Dónde:** entre plantas, y en el indicador de planta del menú. El borde del bloque siguiente se escalona en 3 peldaños.
- **Cómo:** CSS (`border` + `clip-path: polygon`), 0 KB, decorativo con `aria-hidden`.

**Apoyo, el arco (de B):** trazo de 3px en `accent` con su ángulo en grados.
- **Dónde:** solo en dos fotos, la del hero y la de «Entrenar bien». Nunca suelto junto a titulares: el protagonista es la losa.
- **Cómo:** SVG en línea (< 1 KB) sobre zona oscura de la foto. El ángulo debe corresponder a la postura real de la foto; si no se puede medir, sin cifra.
- **No es** una recomendación médica ni técnica: no escribir «ángulo ideal».

**No usar:** carriles, números de carril ni tartán (Olympic Gym); franja de poste (Barbershop02); esquinas de encuadre (Centro Dental).

## Paleta (semilla para design-tokens)

| Rol | Valor | Uso |
|---|---|---|
| bg | `#F6F5F3` | Fondo general |
| surface | `#FFFFFF` | Tarjetas y bloques |
| text | `#2A171B` | Texto principal |
| muted | `#66545A` | Texto secundario |
| primary | `#BF2C44` | Losa, tarjeta del hero, enlaces, pestaña activa |
| on-primary | `#FFFFFF` | Texto sobre primary (5.74:1) |
| accent | `#F7BF1E` | CTA de WhatsApp, canto de la losa, arco y planta de calle |
| on-accent | `#2A171B` | Texto sobre accent (10.05:1) |
| border | `#E2DAD8` | Separadores y bordes |

`accent` nunca como texto sobre fondo claro. En la planta de calle, que es amarilla, el CTA pasa a `text` con letra blanca para que destaque.

Identidad existente respetada: coral y amarillo salen de la fachada que muestra la foto de Facebook (⚠️ falta confirmar que es la suya). El verde de B queda fuera. Logo: `❓`, provisional tipográfico.

## Tipografía
- **Display:** Bricolage Grotesque 800: titulares, números de nivel y dirección; tracking −2 %, interlineado 1.0–1.05.
- **Cuerpo:** Hanken Grotesk 400 y 600, 17px, interlineado 1.6.
- **Carga:** self-hosted con @fontsource-variable, `font-display: swap` y precarga del display.

## Imagen
- **Estilo:** luz de día, una persona de perfil por foto para poder trazar el ángulo; máquinas y muros de bloque.
- **Fuentes permitidas:** solo bancos gratuitos (Unsplash, Pixabay, Pexels) y fotos del cliente. **Sin imágenes generadas con IA.** Todo en `CREDITS.md`.
- **Lo que solo puede dar el cliente** (niveles reales, duchas, fachada, logo): espacio provisional marcado.
- **Provisional en la maqueta:** cuatro fotos de Pexels (licencia gratuita), porque no hubo acceso a las API de Unsplash y Pixabay. En el hero el arco va sin cifra: la persona no está de perfil y el ángulo no se puede medir. Las fotos de los niveles llevan el aviso «Foto de referencia».
- **Términos:** "squat side view", "deadlift form", "gym machines daylight".

## Estructura
- **Menú:** Índice lateral (`nav/NavRail`) como indicador de planta. En móvil, su barra compacta con WhatsApp; sin `BarraAcciones`, que ya usa Olympic Gym.
- **Hero:** foto a sangre con el titular en una tarjeta coral que la pisa, y «Abierto ahora».
- **Servicios:** selector Nivel 1 / Nivel 2 y después el acordeón «Nunca he entrenado / Vuelvo tras una pausa / Ya tengo rutina».
- **Cierre:** planta de calle, bloque amarillo con «San Luis 62» en grande, horario y «Cómo llegar».
- **Diferencia con los hermanos:**
  - Olympic Gym: cambian menú, hero y servicios; el cierre comparte el dato de horario, con otra composición.
  - Centro Dental: solo coincide en usar pestañas.
  - Barbershop02: el hero también lleva foto a sangre, pero aquí es de día y con tarjeta sólida.
  - Dentisalud y Pichardo: no coincide ninguna pieza.

## Forma
- **Radio base:** 4px en botones y campos; 0 en losas y fotos.
- **Bordes y sombras:** borde de 1px, sin sombras.

## Motion
- **Microinteracciones:** 150ms ease-out.
- **Entradas:** la losa se desliza en 300ms al cambiar de nivel; el arco se traza una vez en 400ms; acordeón 200ms.
- **Reduced motion:** todo en su estado final.

## Anti-patrones del sector (ui-ux-pro-max)
- **Diseño estático:** lo responden el selector de niveles y «Abierto ahora».
- **Paleta media del sector** (naranja y verde sobre gris oscuro) y Barlow Condensed: descartadas.

## Por qué esta dirección
Une lo que el gimnasio tiene (dos niveles) con lo que dice de sí mismo (entrenar correctamente, menos lesiones). Los textos hablan del enfoque y **no prometen entrenador ni corrección personal** hasta que el cliente lo confirme.
