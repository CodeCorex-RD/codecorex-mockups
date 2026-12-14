import { cn } from './ui'

interface Props {
  kicker: string
  title: string
  intro?: string
  id: string
  dark?: boolean
  compact?: boolean
  center?: boolean
}

/** Cabecera de sección: etiqueta con regla verde (no eyebrow en mayúsculas) + h2 + entrada. */
export function Head({ kicker, title, intro, id, dark, compact, center }: Props) {
  return (
    <header className={cn(!compact && 'reveal mb-10 max-w-narrow md:mb-12', center && 'mx-auto text-center', dark && 'on-dark')}>
      <p className="kicker">{kicker}</p>
      <h2 id={id} className={cn('mt-4 font-semibold', compact ? 'text-2xl' : 'text-3xl', dark ? 'text-on-inverse' : 'text-text')}>
        {title}
      </h2>
      {intro && <p className={cn('mt-4 text-lg', dark ? 'text-on-inverse' : 'text-muted')}>{intro}</p>}
    </header>
  )
}
