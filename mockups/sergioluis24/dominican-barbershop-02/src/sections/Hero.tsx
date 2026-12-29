import { Icon } from './ui'
import { CtaReserva } from './piezas'

/**
 * Hero: el local de noche a sangre (brand.md). Mientras llega la foto del cliente, el fondo es un
 * provisional oscuro con el brillo rojo y azul del letrero (CSS, 0 KB), marcado como tal.
 * Franja de poste vertical junto al titular, que «gira» mientras está en pantalla.
 * El titular no se anima (LCP).
 */
export function Hero({ eyebrow, title, subtitle, dm, instagram, mapsUrl }: { eyebrow: string; title: string; subtitle: string; dm: string; instagram: string; mapsUrl: string }) {
  const [antes, despues] = title.split(' en la ')
  return (
    <section id="top" className="relative isolate flex min-h-svh items-end overflow-hidden">
      <div aria-hidden="true" className="hero-noche absolute inset-0 -z-10" />
      <p className="absolute right-4 top-24 text-xs text-muted md:right-8">Foto del local de noche · pendiente de la barbería</p>
      <div className="container-page pb-16 pt-32 md:pb-24">
        <div className="grid grid-cols-[auto_1fr] gap-6 md:gap-10">
          <span aria-hidden="true" className="poste poste-v reveal" />
          <div className="max-w-4xl">
            <p className="eyebrow mb-4">{eyebrow}</p>
            <h1 className="text-5xl">
              {antes} <span className="neon">en la {despues}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">{subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaReserva href={dm} />
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <Icon name="pin" className="size-5" /> Cómo llegar<span className="sr-only"> (se abre en otra pestaña)</span>
              </a>
            </div>
            <p className="mt-6 text-sm text-muted">
              Mira los cortes en{' '}
              <a href={instagram} target="_blank" rel="noopener noreferrer" className="link-underline inline-block py-2 text-text">
                Instagram<span className="sr-only"> (se abre en otra pestaña)</span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
