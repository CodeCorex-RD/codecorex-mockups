import { cn } from './ui'

interface Props {
  kicker: string
  title: string
  intro?: string
  id: string
  dark?: boolean
  center?: boolean
  className?: string
}

/** Cabecera de sección: etiqueta con punto turquesa + h2 en serif + entrada. */
export function Head({ kicker, title, intro, id, dark, center, className }: Props) {
  return (
    <header className={cn('reveal mb-10 max-w-narrow md:mb-14', center && 'mx-auto text-center', dark && 'on-dark', className)}>
      <p className="kicker">{kicker}</p>
      <h2 id={id} className={cn('mt-4 text-3xl', dark ? 'text-on-inverse' : 'text-text')}>
        {title}
      </h2>
      {intro && <p className={cn('mt-5 text-lg', dark ? 'text-muted-inverse' : 'text-muted')}>{intro}</p>}
    </header>
  )
}
