import { LoaderCircle } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn.ts'

type Variante = 'primario' | 'secundario' | 'fantasma' | 'peligro'
type Tamano = 'sm' | 'md'

interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante
  tamano?: Tamano
  icono?: ReactNode
  cargando?: boolean
}

const variantes: Record<Variante, string> = {
  primario: 'bg-acento text-sobre-acento hover:bg-acento-hover border-transparent',
  secundario: 'bg-superficie text-tinta border-linea hover:bg-superficie-2',
  fantasma: 'bg-transparent text-tinta border-transparent hover:bg-superficie-2',
  peligro: 'bg-peligro text-white border-transparent hover:opacity-90 dark:text-fondo',
}

const tamanos: Record<Tamano, string> = {
  sm: 'h-8 px-2.5 text-sm gap-1.5',
  md: 'h-10 px-3.5 text-sm gap-2',
}

export function claseBoton(variante: Variante = 'secundario', tamano: Tamano = 'md') {
  return cn(
    'inline-flex shrink-0 items-center justify-center rounded-lg border font-medium whitespace-nowrap transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50',
    variantes[variante],
    tamanos[tamano],
  )
}

export function Boton({ variante = 'secundario', tamano = 'md', icono, cargando = false, className, children, disabled, type = 'button', ...props }: BotonProps) {
  return (
    <button type={type} className={cn(claseBoton(variante, tamano), className)} disabled={disabled || cargando} aria-busy={cargando || undefined} {...props}>
      {cargando ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : icono}
      {children}
    </button>
  )
}
