// Piezas pequeñas y reutilizables del panel.
import { AlertTriangle, CheckCircle2, ExternalLink, Info, XCircle } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { avatarDe } from '../github/api.ts'
import { cn } from '../lib/cn.ts'
import type { Estado, EstadoRun } from '../lib/tipos.ts'

// ── Insignias ───────────────────────────────────────────────────────────────
export type Tono = 'neutro' | 'acento' | 'exito' | 'aviso' | 'peligro'

const tonos: Record<Tono, string> = {
  neutro: 'bg-superficie-2 text-tenue',
  acento: 'bg-acento-suave text-acento',
  exito: 'bg-exito-suave text-exito',
  aviso: 'bg-aviso-suave text-aviso',
  peligro: 'bg-peligro-suave text-peligro',
}

export function Insignia({ tono = 'neutro', children, className }: { tono?: Tono; children: ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap', tonos[tono], className)}>
      {children}
    </span>
  )
}

export function InsigniaEstado({ estado }: { estado: Estado }) {
  return <Insignia tono={estado === 'listo' ? 'exito' : 'aviso'}>{estado === 'listo' ? 'Listo' : 'En progreso'}</Insignia>
}

const runs: Record<EstadoRun, { tono: Tono; texto: string }> = {
  exito: { tono: 'exito', texto: 'Correcto' },
  fallo: { tono: 'peligro', texto: 'Falló' },
  'en curso': { tono: 'acento', texto: 'En curso' },
  'en cola': { tono: 'neutro', texto: 'En cola' },
  cancelado: { tono: 'neutro', texto: 'Cancelado' },
  omitido: { tono: 'neutro', texto: 'Omitido' },
}

export function InsigniaRun({ estado }: { estado: EstadoRun }) {
  const { tono, texto } = runs[estado]
  return (
    <Insignia tono={tono}>
      {estado === 'en curso' && <span className="size-1.5 animate-pulse rounded-full bg-current" aria-hidden="true" />}
      {texto}
    </Insignia>
  )
}

// ── Socios ──────────────────────────────────────────────────────────────────
const COLORES_SOCIO = ['#2f5bea', '#0e7c86', '#8b3fd9', '#a86b00', '#c0365a', '#3d7a1f']

/** Color estable por socio: el mismo que usa la galería pública (orden alfabético de slugs). */
export function colorSocio(socio: string, socios: string[]): string {
  const orden = [...new Set(socios)].sort((a, b) => a.localeCompare(b, 'es', { numeric: true }))
  const i = Math.max(0, orden.indexOf(socio))
  return COLORES_SOCIO[i % COLORES_SOCIO.length] ?? '#2f5bea'
}

export function PuntoSocio({ color, className }: { color: string; className?: string }) {
  return <span className={cn('inline-block size-2.5 shrink-0 rounded-full', className)} style={{ backgroundColor: color }} aria-hidden="true" />
}

// ── Avatar ──────────────────────────────────────────────────────────────────
export function Avatar({ login, tam = 'md', className }: { login: string | null; tam?: 'sm' | 'md' | 'lg' | 'xl'; className?: string }) {
  const [fallo, setFallo] = useState<string | null>(null)
  const clases = { sm: 'size-6', md: 'size-8', lg: 'size-10', xl: 'size-16' }[tam]
  const texto = { sm: 'text-xs', md: 'text-sm', lg: 'text-base', xl: 'text-2xl' }[tam]
  const px = { sm: 48, md: 64, lg: 80, xl: 128 }[tam]
  if (!login) return <span className={cn('inline-block shrink-0 rounded-full bg-superficie-2', clases, className)} aria-hidden="true" />
  // Si GitHub no sirve la imagen, se muestra la inicial en lugar de un icono roto.
  if (fallo === login) {
    return (
      <span
        className={cn('inline-grid shrink-0 place-items-center rounded-full border border-linea bg-acento-suave font-semibold text-acento uppercase', clases, texto, className)}
        aria-hidden="true"
      >
        {login.charAt(0)}
      </span>
    )
  }
  return (
    <img
      src={avatarDe(login, px)}
      alt=""
      loading="lazy"
      onError={() => setFallo(login)}
      className={cn('inline-block shrink-0 rounded-full border border-linea bg-superficie-2 object-cover', clases, className)}
    />
  )
}

// ── Contenedores ────────────────────────────────────────────────────────────
export function Tarjeta({ children, className, titulo, accion }: { children: ReactNode; className?: string; titulo?: ReactNode; accion?: ReactNode }) {
  return (
    <section className={cn('rounded-xl border border-linea bg-superficie', className)}>
      {titulo && (
        <header className="flex items-center justify-between gap-3 border-b border-linea px-4 py-3">
          <h2 className="text-sm font-semibold">{titulo}</h2>
          {accion}
        </header>
      )}
      {children}
    </section>
  )
}

export function CabeceraVista({ titulo, descripcion, acciones }: { titulo: string; descripcion?: ReactNode; acciones?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold tracking-tight">{titulo}</h1>
        {descripcion && <p className="mt-1 max-w-2xl text-sm text-tenue">{descripcion}</p>}
      </div>
      {acciones && <div className="flex flex-wrap items-center gap-2">{acciones}</div>}
    </header>
  )
}

// ── Estados de carga, vacío y error ─────────────────────────────────────────
export function Esqueleto({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-md bg-superficie-2', className)} aria-hidden="true" />
}

export function ListaCargando({ filas = 4 }: { filas?: number }) {
  return (
    <div className="space-y-3 p-4" role="status" aria-label="Cargando">
      {Array.from({ length: filas }, (_, i) => (
        <Esqueleto key={i} className="h-10 w-full" />
      ))}
    </div>
  )
}

export function Vacio({ icono, titulo, children, accion }: { icono?: ReactNode; titulo: string; children?: ReactNode; accion?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 px-6 py-12 text-center">
      {icono && <div className="mb-1 text-tenue">{icono}</div>}
      <p className="font-medium">{titulo}</p>
      {children && <p className="max-w-md text-sm text-tenue">{children}</p>}
      {accion && <div className="mt-3">{accion}</div>}
    </div>
  )
}

type TipoAviso = 'info' | 'exito' | 'aviso' | 'error'
const avisos: Record<TipoAviso, { clase: string; icono: ReactNode }> = {
  info: { clase: 'border-acento/30 bg-acento-suave', icono: <Info className="size-4 text-acento" /> },
  exito: { clase: 'border-exito/30 bg-exito-suave', icono: <CheckCircle2 className="size-4 text-exito" /> },
  aviso: { clase: 'border-aviso/30 bg-aviso-suave', icono: <AlertTriangle className="size-4 text-aviso" /> },
  error: { clase: 'border-peligro/30 bg-peligro-suave', icono: <XCircle className="size-4 text-peligro" /> },
}

export function Aviso({ tipo = 'info', titulo, children, className }: { tipo?: TipoAviso; titulo?: string; children?: ReactNode; className?: string }) {
  const { clase, icono } = avisos[tipo]
  return (
    <div className={cn('flex gap-3 rounded-lg border px-3.5 py-3 text-sm', clase, className)} role={tipo === 'error' ? 'alert' : 'status'}>
      <span className="mt-0.5 shrink-0" aria-hidden="true">
        {icono}
      </span>
      <div className="min-w-0 space-y-1">
        {titulo && <p className="font-medium">{titulo}</p>}
        {children && <div className="text-tinta/90">{children}</div>}
      </div>
    </div>
  )
}

export function ErrorCarga({ error, reintentar }: { error: Error | null; reintentar?: () => void }) {
  if (!error) return null
  return (
    <Aviso tipo="error" titulo="No se pudieron cargar los datos" className="m-4">
      <p>{error.message}</p>
      {reintentar && (
        <button type="button" className="mt-2 font-medium text-acento underline underline-offset-2" onClick={reintentar}>
          Reintentar
        </button>
      )}
    </Aviso>
  )
}

export function EnlaceExterno({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn('inline-flex items-center gap-1 text-acento hover:underline underline-offset-2', className)}>
      {children}
      <ExternalLink className="size-3.5" aria-hidden="true" />
      <span className="sr-only">(se abre en una pestaña nueva)</span>
    </a>
  )
}

/** Barra de progreso hacia la meta de mockups: un segmento por mockup. */
export function BarraProgreso({ listos, enProgreso, meta, color }: { listos: number; enProgreso: number; meta: number; color: string }) {
  const total = Math.max(meta, listos + enProgreso)
  return (
    <div className="flex gap-1" role="img" aria-label={`${listos} listos y ${enProgreso} en progreso de ${meta}`}>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={cn('h-2 flex-1 rounded-full', i >= listos + enProgreso && 'bg-superficie-2')}
          style={i < listos ? { backgroundColor: color } : i < listos + enProgreso ? { backgroundColor: color, opacity: 0.35 } : undefined}
        />
      ))}
    </div>
  )
}
