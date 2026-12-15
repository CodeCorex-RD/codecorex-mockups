import { site } from '../content'
import { Wordmark } from './Navbar'
import { Icon, waLink } from './ui'

/** Pie en español (P1: hoy mezcla inglés y español), con contacto completo. */
export function Footer() {
  const year = new Date().getFullYear()
  const ext = <span className="sr-only"> (se abre en otra pestaña)</span>
  return (
    <footer className="bg-inverse text-on-inverse">
      <div className="container-page grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Wordmark dark />
          <p className="mt-5 max-w-sm text-sm text-muted-inverse">{site.footer.about}</p>
        </div>
        <nav aria-label="Secciones">
          <h2 className="text-xl">La página</h2>
          <ul className="mt-4 space-y-1 text-sm">
            {site.nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-block py-1.5 link-underline">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-xl">Contacto</h2>
          <ul className="mt-4 space-y-1 text-sm">
            <li>
              <a href={waLink(site.whatsapp, site.waMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-1.5 link-underline">
                <Icon name="whatsapp" className="size-4" /> WhatsApp {site.whatsappDisplay}
                {ext}
              </a>
            </li>
            <li>
              <a href={`tel:+1${site.phone.replace(/\D/g, '')}`} className="inline-flex items-center gap-2 py-1.5 link-underline">
                <Icon name="phone" className="size-4" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 break-all py-1.5 link-underline">
                <Icon name="mail" className="size-4" /> {site.email}
              </a>
            </li>
            <li>
              <a href={site.maps} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-1.5 link-underline">
                <Icon name="pin" className="size-4" /> Plaza Corominas, suite 104
                {ext}
              </a>
            </li>
            <li>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 link-underline">
                Facebook{ext}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-muted">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-muted-inverse md:flex-row md:justify-between">
          <p>© {year} {site.name}. {site.footer.legal}</p>
          <a href="./CREDITS.md" className="inline-block py-2 link-underline">Créditos de imágenes</a>
        </div>
      </div>
    </footer>
  )
}
