/*
 * Consultorio Dental Dr. Santiago Pichardo · landing de rediseño (dirección A · Consulta de autor; marco AIDA).
 *
 * Secciones a medida (no repiten rasgos de Dentisalud ni de Centro Dental) y por qué este orden (docs/brief.md §6):
 *  1. Navbar con el nombre en texto (logo vectorial pendiente) y WhatsApp siempre visible.
 *  2. Hero partido: titular en texto real (P1: hoy imagen cortada) + retrato con la silueta del diente (rasgo).
 *  3. El doctor: sustituye al equipo de stock (P0) por la consulta de autor; firma con el 2.º retrato en silueta.
 *  4. Tratamientos: los 9 en filas editoriales, en 3 grupos (variante rows del eje editorial).
 *  5. Un caso real con comparador accesible, en el único bloque oscuro (P0: casos de stock retirados).
 *  6. Su primera visita en 3 pasos + CTA a mitad de página (miedo al presupuesto sorpresa).
 *  7. Opiniones verificables: Facebook con enlace y Google pendiente; sin citas inventadas.
 *  8. Dónde estamos: dirección, horario, Maps y seguros (P2: "Como llegar" sin mapa).
 *  9. FAQ. 10. CTA final en el azul de la marca. 11. Footer en español. Barra de WhatsApp fija en móvil.
 * Ritmo de fondos: bg → surface → bg → inverse → surface → bg → surface → bg → primary → inverse.
 */
import { useEffect } from 'react'
import { initReveal } from './lib/reveal'
import { Navbar } from './sections/Navbar'
import { Hero } from './sections/Hero'
import { Doctor } from './sections/Doctor'
import { Servicios } from './sections/Servicios'
import { Caso } from './sections/Caso'
import { Visita } from './sections/Visita'
import { Opiniones } from './sections/Opiniones'
import { Ubicacion } from './sections/Ubicacion'
import { Faq } from './sections/Faq'
import { CtaFinal } from './sections/CtaFinal'
import { Footer } from './sections/Footer'
import { ToothDefs } from './sections/Tooth'
import { Icon, waLink } from './sections/ui'
import { site } from './content'

export function App() {
  useEffect(() => initReveal(), [])
  return (
    <>
      <ToothDefs />
      <Navbar />
      <main id="main">
        <Hero />
        <Doctor />
        <Servicios />
        <Caso />
        <Visita />
        <Opiniones />
        <Ubicacion />
        <Faq />
        <CtaFinal />
      </main>
      <Footer />
      <div className="sticky-cta fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface px-4 pt-3 md:hidden">
        <a href={waLink(site.whatsapp, site.waMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-accent w-full">
          <Icon name="whatsapp" /> {site.cta}
          <span className="sr-only"> (se abre en otra pestaña)</span>
        </a>
      </div>
    </>
  )
}
