import type { FooterProps } from './types'
import { A } from './ui'

/**
 * Footer.
 * - simple: marca + legal + créditos en una franja.
 * - columns: marca y tagline + columnas de enlaces.
 * Siempre enlaza a los créditos de imágenes si hay `creditsHref`.
 */
export function Footer({ variant = 'simple', brand, tagline, columns = [], legal, creditsHref }: FooterProps) {
  const año = new Date().getFullYear()
  const pie = (
    <div className="flex flex-col gap-2 text-sm text-muted sm:flex-row sm:justify-between">
      <p>{legal ?? `© ${año} ${brand}.`}</p>
      {creditsHref && (
        <a href={creditsHref} className="link-underline inline-block py-2">
          Créditos de imágenes
        </a>
      )}
    </div>
  )
  return (
    <footer className="border-t border-border bg-surface py-12">
      <div className="container-page">
        {variant === 'columns' && (
          <div className="mb-12 grid gap-10 md:grid-cols-[2fr_3fr]">
            <div>
              <p className="font-display text-2xl">{brand}</p>
              {tagline && <p className="mt-2 max-w-xs text-muted">{tagline}</p>}
            </div>
            <div className="flex flex-wrap gap-x-16 gap-y-8 md:justify-end">
            {columns.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <h2 className="text-sm font-semibold">{c.title}</h2>
                <ul className="mt-4 space-y-2 text-sm text-muted">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <A link={l} className="inline-block py-2 hover:text-text" />
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            </div>
          </div>
        )}
        {variant === 'simple' && <p className="mb-4 font-display text-xl">{brand}</p>}
        {pie}
      </div>
    </footer>
  )
}
