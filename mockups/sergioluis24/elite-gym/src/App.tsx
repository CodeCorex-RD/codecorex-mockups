// Elite Gym · «Dos niveles, buena técnica» (docs/brand.md). Marco AIDA (docs/brief.md).
// Huella estructural, distinta de los mockups hermanos:
// - Menú: índice lateral (nav/NavRail) como indicador de planta; sin BarraAcciones, que ya usa Olympic Gym.
// - Hero: escena a sangre con el titular en una tarjeta coral.
// - Servicios: selector de niveles + acordeón por necesidad.
// - Cierre: planta de calle en amarillo, con la dirección en grande y el horario.
// Sin testimonios: solo hay una reseña legible (2023) y falta permiso para citarla.
import { useEffect } from 'react'
import { site } from './content'
import { useEstado } from './lib/horario'
import { initReveal } from './lib/reveal'
import heroImg from './assets/hero-sentadilla.jpg?as=picture'
import tecnicaImg from './assets/tecnica-peso-muerto.jpg?as=picture'
import pesasImg from './assets/nivel-pesas.jpg?as=picture'
import maquinasImg from './assets/nivel-maquinas.jpg?as=picture'
import { Calle } from './sections/Calle'
import { Dia } from './sections/Dia'
import { Faq } from './sections/Faq'
import { Hero } from './sections/Hero'
import { Niveles } from './sections/Niveles'
import { Planes } from './sections/Planes'
import { Tecnica } from './sections/Tecnica'
import { NavRail } from './sections/nav/NavRail'
import { waLink } from './sections/ui'

const imgNiveles = {
  2: { src: pesasImg, alt: 'Discos de pesas ordenados en un estante, contra un muro de bloque gris' },
  1: { src: maquinasImg, alt: 'Fila de máquinas de placas en una sala con ventanas' },
} as const

export function App() {
  useEffect(() => initReveal(), [])
  const estado = useEstado(site.horario)
  const wa = { label: 'Escríbenos por WhatsApp', href: waLink(site.whatsapp, site.waMessage), external: true }
  const llamar = { label: `Llama al ${site.phone}`, href: site.phoneHref }

  return (
    <>
      <NavRail brand={site.name} plantas={site.plantas} cta={wa} />
      <main id="main" tabIndex={-1} className="outline-none lg:pl-64">
        <Hero {...site.hero} image={{ src: heroImg, alt: 'Un hombre en la parte baja de una sentadilla con barra, con la espalda firme' }} cta={wa} llamar={llamar} estado={estado} />
        <Tecnica {...site.tecnica} image={{ src: tecnicaImg, alt: 'Una mujer de perfil inclinada desde la cadera durante un peso muerto, con el ángulo de la cadera marcado' }} />
        <Niveles {...site.local} niveles={site.local.niveles.map((n) => ({ ...n, image: imgNiveles[n.id] }))} />
        <Dia {...site.dia} />
        <span className="losa" aria-hidden="true" />
        <Faq variant="twocol" id="empezar" title={site.empezar.title} items={[...site.empezar.casos]} />
        <Planes {...site.planes} whatsapp={site.whatsapp} />
        <Faq variant="twocol" title="Preguntas antes de venir" items={[...site.faq]} />
        <Calle {...site.calle} horario={site.horario} estado={estado} cta={wa} llamar={llamar} mapsUrl={site.mapsUrl} />
      </main>
      <footer className="bg-surface lg:pl-64">
        <div className="container-page flex flex-col gap-2 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Propuesta de página para Elite Gym preparada por CodeCorex. Logotipo y fotos provisionales.</p>
          <a href="./CREDITS.md" className="link-underline inline-block shrink-0 py-2">Créditos</a>
        </div>
      </footer>
    </>
  )
}
