/*
 * Body Revolution RD · landing (dirección A «La ficha de rutina» + sello de B, marco AIDA). docs/brand.md
 *
 * Huella estructural, distinta de Olympic Gym y Elite Gym (mismo barrio) y del resto del repo:
 *  - Menú: isla flotante (nav/NavIsla), con «Llamar» siempre visible.
 *  - Hero: collage asimétrico de 3 fotos con la ficha de rutina y el sello giratorio.
 *  - Servicios: selector «Elige tu punto de partida» (radios con casilla) + bento de áreas (extras/Bento).
 *  - Primera visita: tarjetas apiladas con casillas (extras/TarjetasApiladas).
 *  - Cierre: formulario de tres campos junto al teléfono grande y el sello; pie claro.
 * Orden AIDA: atención (hero) → interés (nombre nuevo, punto de partida) → deseo (gimnasio, primera visita)
 * → acción (preguntas que quitan objeciones y el formulario).
 * Ritmo de fondos: bg → primary (franja) → bg → surface-2 → bg → surface-2 → bg → pie claro.
 * Sin librerías extra: todo con CSS y React (0 KB añadidos sobre la base).
 */
import { useEffect } from 'react'
import { initReveal } from './lib/reveal'
import { Hero, Menu, NombreNuevo } from './sections/Cabeza'
import { Contacto, Empieza, Gimnasio, Pie, Preguntas, Visita } from './sections/Cuerpo'

export function App() {
  useEffect(() => initReveal(), [])
  return (
    <>
      <Menu />
      <main id="main">
        <Hero />
        <NombreNuevo />
        <Empieza />
        <Gimnasio />
        <Visita />
        <Preguntas />
        <Contacto />
      </main>
      <Pie />
    </>
  )
}
