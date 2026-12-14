/*
 * Centro Dental Especializado · landing de rediseño (dirección C · Desde 1982, encuadre clínico; marco AIDA).
 *
 * Secciones hechas a medida (no las variantes de Dentisalud) y por qué este orden (docs/brief.md §6):
 *  1. Navbar con el logo real y WhatsApp siempre visible.
 *  2. Hero partido: titular sobre fondo sólido (P0: blanco sobre foto clara) + foto del equipo con encuadre.
 *     Datos dentro del texto, sin fila de cifras (recurso del hero de Dentisalud).
 *  3. Seguros: los 11 logos al principio, la primera duda del afiliado.
 *  4. Servicios en pestañas: los 14, agrupados en 6 áreas (P2: la portada mostraba 3).
 *  5. Laboratorio propio en banda oscura: el diferencial que hoy está enterrado en "Prótesis".
 *  6. Casos: comparador antes/después accesible (input range).
 *  7. Equipo: 16 especialistas filtrables por especialidad.
 *  8. Sucursales: selector con dirección, horario, cómo llegar y WhatsApp a la sede (anti-patrón "No map").
 *  9. FAQ: seguro, niños, precio, dolor, laboratorio, emergencias.
 * 10. CTA final en el azul de la marca con los 3 pasos de la cita.
 * 11. Footer con todas las columnas llenas. Barra fija de WhatsApp en móvil.
 * Ritmo de fondos: surface-2 → surface → bg → inverse → surface-2 → bg → surface-2 → bg → primary → inverse.
 */
import { useEffect } from 'react'
import { initReveal } from './lib/reveal'
import { Navbar } from './sections/Navbar'
import { Hero } from './sections/Hero'
import { Seguros } from './sections/Seguros'
import { Servicios } from './sections/Servicios'
import { Laboratorio } from './sections/Laboratorio'
import { Casos } from './sections/Casos'
import { Equipo } from './sections/Equipo'
import { Sucursales } from './sections/Sucursales'
import { Faq } from './sections/Faq'
import { CtaFinal } from './sections/CtaFinal'
import { Footer } from './sections/Footer'
import { Icon, waLink } from './sections/ui'
import { site } from './content'

export function App() {
  useEffect(() => initReveal(), [])
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Seguros />
        <Servicios />
        <Laboratorio />
        <Casos />
        <Equipo />
        <Sucursales />
        <Faq />
        <CtaFinal />
      </main>
      <Footer />
      <div className="sticky-cta fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface px-4 pt-3 md:hidden">
        <a href={waLink(site.whatsapp, site.waMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-accent w-full">
          <Icon name="whatsapp" /> {site.hero.cta}
          <span className="sr-only"> (se abre en otra pestaña)</span>
        </a>
      </div>
    </>
  )
}
