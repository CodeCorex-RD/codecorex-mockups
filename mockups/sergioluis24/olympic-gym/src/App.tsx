// Olympic Gym · dirección A «Carril 94» (docs/brand.md). Marco AIDA (docs/brief.md).
// Huella estructural (section-library/references/estructuras.md), distinta de los mockups hermanos:
// - Menú: Barra doble (nav/NavDoble, del catálogo) con franja en primary: el horario y la dirección son
//   justo lo que hoy se contradice en los directorios. En móvil, Barra de acciones (nav/BarraAcciones).
// - Hero: titular a todo el ancho + foto en banda debajo, cruzada por las líneas de carril.
// - Servicios (áreas): tarjetas con scroll-snap (extras/CarruselSnap, del catálogo).
// - Cierre: mapa y horario, sin banda de color, + pie claro con la marca en grande.
// Secciones numeradas como carriles 01–07. Sin testimonios: el brief no tiene reseñas utilizables.
import { useEffect } from 'react'
import { initReveal } from './lib/reveal'
import { useEstado } from './lib/horario'
import { site } from './content'
import heroImg from './assets/hero-sentadilla.jpg?as=picture'
import pesasImg from './assets/area-pesas.jpg?w=480;960&quality=55&as=picture'
import maquinasImg from './assets/area-maquinas.jpg?w=480;960&as=picture'
import { waLink } from './sections/ui'
import { NavDoble } from './sections/nav/NavDoble'
import { BarraAcciones } from './sections/nav/BarraAcciones'
import { Logo } from './sections/Logo'
import { Hero } from './sections/Hero'
import { Carril } from './sections/carril'
import { PorQue } from './sections/PorQue'
import { Areas } from './sections/Areas'
import { Planes } from './sections/Planes'
import { Pasos } from './sections/Pasos'
import { Horario } from './sections/Horario'
import { Faq } from './sections/Faq'
import { Visitanos } from './sections/Visitanos'
import { Pie } from './sections/Pie'

const imgAreas = {
  pesas: { src: pesasImg, alt: 'Estante con mancuernas hexagonales y bancos planos en una sala con ventanales' },
  maquinas: { src: maquinasImg, alt: 'Una mujer entrena sentada en una máquina de poleas' },
} as const

export function App() {
  useEffect(() => initReveal(), [])
  const estado = useEstado(site.horario)
  const wa = { label: 'Escríbenos por WhatsApp', href: waLink(site.whatsapp, site.waMessage), external: true }
  const llamar = { label: `Llama al ${site.phone}`, href: site.phoneHref }

  return (
    <>
      <NavDoble
        brand={site.name}
        logo={<Logo />}
        links={[...site.nav]}
        cta={wa}
        datos={[
          { icon: 'clock', texto: estado.texto, abierto: estado.abierto },
          { icon: 'pin', texto: 'Av. Las Carreras 94, Santiago', href: site.mapsUrl },
          { icon: 'phone', texto: site.phone, href: site.phoneHref },
        ]}
      />
      <main id="main">
        <Hero eyebrow={site.hero.eyebrow} title={site.hero.title} subtitle={site.hero.subtitle} cta={wa} llamar={llamar} estado={estado} image={{ src: heroImg, alt: site.hero.alt }} />
        <PorQue items={site.porQue} />
        <Areas items={site.areas.map((a) => ({ ...a, image: a.key in imgAreas ? imgAreas[a.key as keyof typeof imgAreas] : undefined }))} />
        <Planes planes={site.planes} nota={site.planesNota} whatsapp={site.whatsapp} />
        <Pasos pasos={site.pasos} />
        <Carril />
        <Horario horario={site.horario} hoy={estado.hoy} estado={estado} />
        <Carril />
        <FaqCarril />
        <Visitanos title={site.cierre.title} text={site.cierre.text} address={site.address} phone={site.phone} phoneHref={site.phoneHref} cta={wa} mapsUrl={site.mapsUrl} mapEmbed={site.mapEmbed} />
      </main>
      <Pie links={site.nav} creditsHref="./CREDITS.md" />
      <BarraAcciones
        acciones={[
          { label: 'WhatsApp', href: wa.href, external: true, icon: 'whatsapp', destacada: true },
          { label: 'Llamar', href: site.phoneHref, icon: 'phone' },
          { label: 'Cómo llegar', href: site.mapsUrl, external: true, icon: 'pin' },
        ]}
      />
    </>
  )
}

/** 06 · Preguntas: el FAQ del catálogo (twocol) con el número de carril encima del título. */
function FaqCarril() {
  return <Faq variant="twocol" num={6} title="Preguntas antes de empezar" items={site.faq.map((f) => ({ ...f }))} />
}
