// Dominican Barbershop02 · dirección A «Neón de la marginal» (docs/brand.md). Marco AIDA (docs/brief.md).
// Huella estructural (section-library/references/estructuras.md), distinta de todos los hermanos:
// - Menú: a pantalla completa (nav/NavOverlay, del catálogo), transparente sobre el hero oscuro.
// - Hero: el local de noche a sangre (fondo provisional hasta tener la foto) con la franja de poste vertical.
// - Servicios: carta de precios (Services «menu», del catálogo) con marquesina de especialidades (extras/Marquesina).
// - Cierre: formulario que arma el mensaje de reserva + pie oscuro.
// Sin testimonios: no hay reseñas públicas. Las fotos del trabajo son espacios reservados con enlace a su Instagram.
import { useEffect } from 'react'
import { initReveal } from './lib/reveal'
import { arrancarAnimaciones } from './lib/arrancar'
import { site } from './content'
import { NavOverlay } from './sections/nav/NavOverlay'
import { Hero } from './sections/Hero'
import { Services } from './sections/Services'
import { Marquesina } from './sections/extras/Marquesina'
import { Poste } from './sections/piezas'
import { Combo } from './sections/Combo'
import { Barberos } from './sections/Barberos'
import { Cortes } from './sections/Cortes'
import { Faq } from './sections/Faq'
import { Reserva } from './sections/Reserva'
import { Pie } from './sections/Pie'

export function App() {
  useEffect(() => initReveal(), [])
  useEffect(() => arrancarAnimaciones(), [])
  const reservar = { label: 'Reserva por Instagram', href: site.instagramDm, external: true }

  return (
    <>
      <NavOverlay
        brand={site.name}
        links={[...site.nav]}
        cta={reservar}
        contacto={[
          { label: site.instagramHandle, href: site.instagram, external: true },
          { label: 'Cómo llegar', href: site.mapsUrl, external: true },
        ]}
      />
      <main id="main">
        <Hero eyebrow={site.hero.eyebrow} title={site.hero.title} subtitle={site.hero.subtitle} dm={site.instagramDm} instagram={site.instagram} mapsUrl={site.mapsUrl} />
        <Poste />
        <div className="border-b border-border py-5">
          <Marquesina
            etiqueta="Especialidades"
            segundos={30}
            items={site.especialidades.map((e) => (
              <span className="font-display text-2xl font-bold uppercase text-muted">{e}</span>
            ))}
          />
        </div>
        <Services variant="menu" eyebrow="Servicios" title="La carta" intro={site.serviciosNota} items={site.servicios.map((s) => ({ ...s }))} />
        <Combo pasos={site.combo} />
        <Barberos items={site.barberos} />
        <Cortes instagram={site.instagram} handle={site.instagramHandle} />
        <Faq variant="twocol" eyebrow="Preguntas" title="Antes de venir" items={site.faq.map((f) => ({ ...f }))} />
        <Poste />
        <Reserva
          title={site.reserva.title}
          text={site.reserva.text}
          servicios={site.servicios.map((s) => s.title)}
          barberos={site.barberos.map((b) => b.name)}
          dm={site.instagramDm}
          address={site.address}
          mapsUrl={site.mapsUrl}
          horario={site.horario}
        />
      </main>
      <Pie links={site.nav} instagram={site.instagram} handle={site.instagramHandle} creditsHref="./CREDITS.md" />
    </>
  )
}
