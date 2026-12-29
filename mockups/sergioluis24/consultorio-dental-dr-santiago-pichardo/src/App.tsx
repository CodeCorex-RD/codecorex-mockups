/*
 * Consultorio Dental Dr. Santiago Pichardo · landing de rediseño (dirección A · Consulta de autor, marco AIDA).
 *
 * Orden (docs/brief.md §6) y qué responde cada sección al diagnóstico (28/100):
 *  1. Navbar con el nombre en texto (logo en vector pendiente) y WhatsApp visible.
 *  2. Hero: titular serif en texto real (P1: hoy es una imagen cortada) + retrato en silueta de diente.
 *  3. El doctor: consulta de autor en lugar del equipo de stock con nombres falsos (P0).
 *  4. Servicios: los 9 como índice editorial en 3 grupos, sin fotos de stock (P2: frases genéricas).
 *  5. Caso real con comparador (P0: casos de stock "Samantha J.").
 *  6. Primera visita + opiniones reales (anti-patrón "No testimonials", sin inventar citas).
 *  7. Ubicación con Maps (P2: "Como llegar" vacío). 8. FAQ animado. 9. Cierre azul + pie en español.
 * Ritmo de fondos: bg → surface → bg → inverse → surface → bg → surface → primary → inverse.
 * Distinto de Dentisalud y de Centro Dental Especializado: rasgo, tipografías y estructura de hero propios.
 */
import { useEffect } from 'react'
import { initReveal } from './lib/reveal'
import { Hero, Navbar } from './sections/Cabeza'
import { Caso, Cierre, Confianza, Doctor, Faq, Servicios, Ubicacion } from './sections/Cuerpo'
import { Icon, waLink } from './sections/ui'
import { site } from './content'

export function App() {
  useEffect(() => initReveal(), [])
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Doctor />
        <Servicios />
        <Caso />
        <Confianza />
        <Ubicacion />
        <Faq />
      </main>
      <Cierre />
      <div className="sticky-cta fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface px-4 pt-3 md:hidden">
        <a href={waLink(site.whatsapp, site.waMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-accent w-full">
          <Icon name="whatsapp" /> {site.hero.cta}
          <span className="sr-only"> (se abre en otra pestaña)</span>
        </a>
      </div>
    </>
  )
}
