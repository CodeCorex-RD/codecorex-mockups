/*
 * Dentisalud · landing de rediseño (dirección A · Consulta de familia, marco AIDA).
 *
 * Por qué este orden y estas variantes (brief.md + brand.md + ui-ux-pro-max):
 *  1. Navbar bar con el logo real y CTA de WhatsApp: el contacto nunca se esconde.
 *  2. Hero split: foto real de las directoras (la marca se vende con personas) + chips con la
 *     nota de Google, los seguros y el sábado. Responde a "hero sin titular ni CTA" (P1) y a
 *     "Hidden reviews", anti-patrón del sector en ui-ux-pro-max.
 *  3. Prueba social stats: solo cifras ✅ (4.8 ★, 7 especialistas, 17 ARS, desde 1994). Sustituye
 *     los contadores contradictorios del sitio actual (16/26/"más de 20" años).
 *  4. Tratamientos grid con fotos reales, agrupados por necesidad (eje cercanía → grid).
 *  5. Precios en tabla + seguros: el diferencial frente a competidores sin precios (brief §4-5).
 *  6. Cómo funciona steps: baja el miedo al "precio sorpresa".
 *  7. Equipo (sección propia): siete doctoras con nombre.
 *  8. Testimonios quotes + CTA repetido (patrón hero-testimonials-cta de ui-ux-pro-max).
 *  9. FAQ twocol: las objeciones reales (seguro, precio, cuotas, niños, sábado).
 * 10. CTA final band en primary: el único bloque de color fuerte.
 * 11. Contacto split con WhatsApp, teléfono, horario en español y "Cómo llegar" (sin mapa
 *     incrustado: el del sitio actual está roto, P0).
 * Ritmo de fondos: bg → surface → bg → surface → bg → surface → bg → surface → primary → bg → surface.
 */
import { useEffect } from 'react'
import { initReveal } from './lib/reveal'
import heroImg from './assets/hero-doctoras.png?format=avif;webp;png&as=picture'
import logo from './assets/logo-dentisalud.png'
import dinarda from './assets/dra-dinarda-vargas.png?w=220&as=picture'
import nathalie from './assets/dra-nathalie-rodriguez.png?w=220&as=picture'
import massiel from './assets/dra-massiel-rodriguez.png?w=220&as=picture'
import liliana from './assets/dra-liliana-diaz.png?w=220&as=picture'
import any from './assets/dra-any-villalona.png?w=220&as=picture'
import elmis from './assets/dra-elmis-lopez.png?w=220&as=picture'
import johanna from './assets/dra-johanna-mendoza.png?w=220&as=picture'
import estetica from './assets/tratamiento-estetica.png?as=picture'
import ortodoncia from './assets/tratamiento-ortodoncia.jpg?w=480;720&as=picture'
import protesis from './assets/tratamiento-protesis.png?as=picture'
import ninos from './assets/tratamiento-ninos.jpg?as=picture'
import general from './assets/tratamiento-general.jpg?as=picture'
import ctaVideo from './assets/cta-familia.mp4'
import ctaPoster from './assets/cta-familia-poster.jpg'
import seguros from './assets/seguros-ars.png?w=480;960;1350&as=picture'
import { Navbar } from './sections/Navbar'
import { Hero } from './sections/Hero'
import { SocialProof } from './sections/SocialProof'
import { Services } from './sections/Services'
import { Pricing } from './sections/Pricing'
import { HowItWorks } from './sections/HowItWorks'
import { Team } from './sections/Team'
import { Testimonials } from './sections/Testimonials'
import { Faq } from './sections/Faq'
import { CtaFinal } from './sections/CtaFinal'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { Icon, waLink } from './sections/ui'
import type { Link } from './sections/types'
import { fotosLibres, site } from './content'

const fotosTratamientos = { estetica, ortodoncia, protesis, ninos, general }
const fotosEquipo = { dinarda, nathalie, massiel, liliana, any, elmis, johanna }

export function App() {
  // El revelado se inicia cuando React ya pintó todas las secciones (antes podía no encontrarlas).
  useEffect(() => initReveal(), [])
  const wa: Link = { label: site.ctaLabel, href: waLink(site.whatsapp, site.waMessage), external: true }
  const llamar: Link = { label: `Llamar al ${site.phone}`, href: `tel:+1${site.phone.replace(/\D/g, '')}` }

  return (
    <>
      <Navbar brand={site.name} logoSrc={logo} links={[...site.nav]} cta={wa} />
      <main id="main">
        <Hero
          variant="split"
          eyebrow={site.hero.eyebrow}
          title={site.hero.title}
          subtitle={site.hero.subtitle}
          primaryCta={wa}
          secondaryCta={llamar}
          chips={site.hero.chips}
          image={{ src: heroImg, alt: site.hero.alt }}
        />
        <SocialProof variant="stats" title="Dentisalud en cifras" stats={[...site.stats]} />
        <Services
          id="tratamientos"
          variant="grid"
          eyebrow={site.services.eyebrow}
          title={site.services.title}
          intro={site.services.intro}
          items={site.services.items.map((s) => ({ title: s.title, text: s.text, image: { src: fotosTratamientos[s.key], alt: s.alt } }))}
        />
        <Pricing
          variant="table"
          eyebrow={site.pricing.eyebrow}
          title={site.pricing.title}
          intro={site.pricing.intro}
          plans={site.pricing.plans.map((p) => ({ name: p.name, price: p.price, period: 'period' in p ? p.period : undefined, features: [...p.features], cta: wa }))}
          note={site.pricing.note}
          insurers={site.pricing.insurers}
          insurersImage={{ src: seguros, alt: `Logos de las ${site.pricing.insurers.length} aseguradoras aceptadas: ${site.pricing.insurers.join(', ')}` }}
          insurersNote={site.pricing.insurersNote}
        />
        <HowItWorks eyebrow={site.steps.eyebrow} title={site.steps.title} steps={[...site.steps.items]} photo={fotosLibres.consulta} />
        <Team
          eyebrow={site.team.eyebrow}
          title={site.team.title}
          intro={site.team.intro}
          members={site.team.members.map((p) => ({
            name: p.name,
            role: p.role,
            title: 'title' in p ? p.title : undefined,
            since: 'since' in p ? p.since : undefined,
            quote: p.quote,
            image: { src: fotosEquipo[p.key], alt: p.alt },
          }))}
          note={site.team.note}
        />
        <Testimonials variant="quotes" eyebrow={site.testimonials.eyebrow} title={site.testimonials.title} items={[...site.testimonials.items]} cta={wa} />
        <Faq variant="twocol" title={site.faq.title} items={[...site.faq.items]} photo={fotosLibres.revision} />
        <CtaFinal variant="band" title={site.cta.title} intro={site.cta.intro} primaryCta={wa} secondaryCta={llamar} video={{ src: ctaVideo, poster: ctaPoster }} />
        <Contact
          variant="split"
          eyebrow={site.contact.eyebrow}
          title={site.contact.title}
          intro={site.contact.intro}
          whatsapp={site.whatsapp}
          whatsappMessage={site.waMessage}
          phone={site.phone}
          email={site.email}
          address={site.address}
          hours={[...site.hours]}
          mapsUrl={site.mapsUrl}
          fields={['name', 'phone', 'service', 'message']}
          services={[...site.contact.services]}
          photo={fotosLibres.sala}
        />
      </main>
      <Footer
        variant="columns"
        brand={site.name}
        tagline={site.footer.tagline}
        legal={`© ${new Date().getFullYear()} ${site.footer.legal}`}
        columns={[
          { title: 'Clínica', links: [...site.nav] },
          {
            title: 'Contacto',
            links: [
              { label: 'WhatsApp', href: wa.href, external: true },
              { label: site.phone, href: llamar.href },
              { label: 'Cómo llegar', href: site.mapsUrl, external: true },
              { label: 'Instagram', href: site.instagram, external: true },
            ],
          },
        ]}
        creditsHref="./CREDITS.md"
      />

      {/* Barra fija en móvil: WhatsApp y llamada siempre a mano (patrón CTA fijo de ui-ux-pro-max) */}
      <div className="sticky-cta fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-border bg-bg px-gutter pt-3 shadow-md md:hidden">
        <a href={wa.href} target="_blank" rel="noopener noreferrer" className="btn btn-accent flex-1">
          <Icon name="whatsapp" /> WhatsApp<span className="sr-only"> (se abre en otra pestaña)</span>
        </a>
        <a href={llamar.href} className="btn btn-ghost">
          <Icon name="phone" />
          <span>Llamar</span>
        </a>
      </div>
    </>
  )
}
