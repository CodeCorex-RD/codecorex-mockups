import logo from '../assets/logo-cde.png?w=360&format=webp'
import { site } from '../content'
import { Icon, waLink } from './ui'

/** Pie con todas las columnas llenas (P2 del sitio actual: Servicios y Casos estaban vacías). */
export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-inverse text-on-inverse">
      <div className="container-page grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <span className="inline-block rounded-sm bg-surface p-3">
            <img src={logo} alt={site.name} width={608} height={164} loading="lazy" className="h-9 w-auto" />
          </span>
          <p className="mt-5 max-w-sm text-sm">{site.footer.about}</p>
        </div>
        <nav aria-label="Secciones">
          <h2 className="font-display text-lg font-semibold">La clínica</h2>
          <ul className="mt-4 space-y-1 text-sm">
            {site.nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-block py-1.5 link-underline">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-lg font-semibold">Sucursales</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {site.sucursales.list.map((s) => (
              <li key={s.key}>
                <a href={s.maps} target="_blank" rel="noopener noreferrer" className="inline-block py-1 font-semibold link-underline">
                  {s.name}
                  <span className="sr-only"> en Google Maps (se abre en otra pestaña)</span>
                </a>
                <p>{s.address}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold">Contacto</h2>
          <ul className="mt-4 space-y-1 text-sm">
            <li>
              <a href={waLink(site.whatsapp, site.waMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-1.5 link-underline">
                <Icon name="whatsapp" className="size-4" /> WhatsApp {site.whatsappDisplay}
                <span className="sr-only"> (se abre en otra pestaña)</span>
              </a>
            </li>
            <li>
              <a href={`tel:+1${site.phone.replace(/\D/g, '')}`} className="inline-flex items-center gap-2 py-1.5 link-underline">
                <Icon name="phone" className="size-4" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 py-1.5 link-underline break-all">
                <Icon name="mail" className="size-4" /> {site.email}
              </a>
            </li>
          </ul>
          <ul className="mt-5 flex gap-4 text-sm">
            <li><a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="inline-block py-2 link-underline">Instagram<span className="sr-only"> (se abre en otra pestaña)</span></a></li>
            <li><a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="inline-block py-2 link-underline">Facebook<span className="sr-only"> (se abre en otra pestaña)</span></a></li>
            <li><a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="inline-block py-2 link-underline">YouTube<span className="sr-only"> (se abre en otra pestaña)</span></a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-muted">
        <div className="container-page flex flex-col gap-2 py-6 text-xs md:flex-row md:justify-between">
          <p>© {year} {site.name}. {site.footer.legal}</p>
          <a href="./CREDITS.md" className="inline-block py-2 link-underline">Créditos de imágenes</a>
        </div>
      </div>
    </footer>
  )
}
