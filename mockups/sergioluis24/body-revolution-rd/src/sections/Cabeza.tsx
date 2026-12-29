// Menú (isla flotante), hero (collage + ficha de rutina + sello) y la franja «nombre nuevo».
import { fotos, site } from '../content'
import { NavIsla } from './nav/NavIsla'
import { Casillas, Sello } from './marca'
import { Icon, UnsplashPic, waLink } from './ui'

export function Menu() {
  return <NavIsla brand={site.name} links={site.nav} cta={{ label: 'Llamar', href: site.tel }} />
}

export function Hero() {
  const { hero } = site
  return (
    <section id="top" aria-labelledby="hero-titulo" className="overflow-x-clip pb-section pt-28 md:pt-36">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <p className="flex items-center gap-3 text-sm font-semibold text-primary-ink">
            <Casillas total={1} />
            {hero.eyebrow}
          </p>
          <h1 id="hero-titulo" className="mt-5 text-5xl">
            {hero.titulo}
          </h1>
          <p className="mt-6 max-w-prose text-lg text-muted">{hero.subtitulo}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={site.tel} className="btn btn-accent">
              <Icon name="phone" /> {hero.cta}
            </a>
            <a href={waLink(site.whatsapp, 'Hola, quiero empezar a entrenar en Body Revolution RD.')} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <Icon name="whatsapp" /> {hero.secundario}
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </div>
          <p className="mt-3 text-xs text-muted">{site.whatsappValidar}</p>
          <p className="mt-8 text-sm text-muted">
            {site.direccion} · {site.ciudad} ·{' '}
            <a href={site.mapa} target="_blank" rel="noopener noreferrer" className="enlace inline-block py-2 text-primary-ink">
              Cómo llegar<span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </p>
        </div>

        {/* Collage: tres fotos de proporciones distintas, la ficha encima y el sello en la esquina */}
        <div className="relative">
          <div className="collage">
            <UnsplashPic photo={fotos.explica} figureClassName="collage-a" priority sizes="(min-width: 1024px) 30vw, 60vw" />
            <UnsplashPic photo={fotos.acompana} figureClassName="collage-b" priority sizes="(min-width: 1024px) 25vw, 50vw" />
            <UnsplashPic photo={fotos.sala} figureClassName="collage-c" priority sizes="(min-width: 1024px) 38vw, 75vw" />
          </div>
          <Sello className="absolute -top-5 right-0 w-24 lg:-top-6 lg:-right-4 lg:w-30" />
          <aside aria-label={hero.ficha.titulo} className="ficha reveal relative z-10 mx-auto -mt-16 w-11/12 max-w-sm p-5 lg:absolute lg:-bottom-10 lg:-left-8 lg:mt-0 lg:w-80">
            <p className="flex items-baseline justify-between">
              <span className="whitespace-nowrap font-display text-lg">{hero.ficha.titulo}</span>
              <span className="whitespace-nowrap text-xs font-semibold text-primary-ink">{hero.ficha.nombre}</span>
            </p>
            <ul className="mt-4">
              {hero.ficha.filas.map((f) => (
                <li key={f.ejercicio} className="flex h-9 items-center justify-between gap-3 text-sm">
                  <span>{f.ejercicio}</span>
                  <span className="flex items-center gap-2">
                    <span className="font-semibold tabular-nums text-muted">{f.series}</span>
                    <Casillas total={1} className="[&_.casilla]:size-4" />
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs font-semibold text-accent-ink">{hero.ficha.firma}</p>
          </aside>
        </div>
      </div>
    </section>
  )
}

export function NombreNuevo() {
  const { nombre } = site
  return (
    <section aria-labelledby="nombre-titulo" className="on-dark bg-primary text-on-primary">
      <div className="container-page flex flex-col gap-2 py-8 md:flex-row md:items-center md:gap-6">
        <Casillas total={2} />
        <h2 id="nombre-titulo" className="text-2xl">
          {nombre.titulo}
        </h2>
        <p className="text-on-primary md:ml-auto">
          {nombre.texto} <span className="text-sm opacity-90">{nombre.validar}</span>
        </p>
      </div>
    </section>
  )
}
