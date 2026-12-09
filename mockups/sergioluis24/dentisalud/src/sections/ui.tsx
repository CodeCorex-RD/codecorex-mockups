// Piezas base compartidas por las secciones de Vite + React.
import { useEffect, useRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import type { ImageRef, Link } from './types'

/** Índice para el escalonado de .stagger (style={idx(i)}). */
export const idx = (i: number): CSSProperties => ({ '--i': i }) as CSSProperties

export const cn = (...c: (string | false | null | undefined)[]): string => c.filter(Boolean).join(' ')

/** Salida de vite-imagetools con `?as=picture`. */
export interface Picture {
  sources: Record<string, string>
  img: { src: string; w: number; h: number }
}

interface PicProps {
  image: ImageRef<Picture>
  sizes?: string
  className?: string
  /** true solo para la imagen LCP (hero): carga eager + fetchpriority high. */
  priority?: boolean
}

export function Pic({ image, sizes = '100vw', className, priority = false }: PicProps) {
  const { sources, img } = image.src
  return (
    <picture>
      {Object.entries(sources).map(([format, srcSet]) => (
        <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
      ))}
      <img
        src={img.src}
        width={img.w}
        height={img.h}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={className}
      />
    </picture>
  )
}

/** Foto de Unsplash: se enlaza directo a images.unsplash.com (lo exigen sus reglas de API; no se rehospeda). */
export interface UnsplashPhoto {
  /** URL `raw` de la API (imgix): se le añaden ancho, formato y recorte. */
  raw: string
  alt: string
  /** Dimensiones del original, para reservar el espacio (sin CLS). */
  width: number
  height: number
  photographer: string
  /** Perfil del fotógrafo con los parámetros utm de la API. */
  profileUrl: string
}

/**
 * Imagen de Unsplash con srcset (auto=format → AVIF/WebP) y lazy.
 * Sin pie de foto visible (decisión del equipo): el crédito al fotógrafo queda en CREDITS.md,
 * enlazado desde "Créditos de imágenes" del footer. La API de Unsplash pide atribución al mostrar
 * la foto: si el sitio se publica de verdad, recuperar el crédito visible o descargar con licencia.
 */
export function UnsplashPic({ photo, sizes = '100vw', className, figureClassName }: { photo: UnsplashPhoto; sizes?: string; className?: string; figureClassName?: string }) {
  const url = (w: number) => `${photo.raw}&w=${w}&q=70&auto=format&fit=crop`
  return (
    <figure className={figureClassName}>
      <img
        src={url(960)}
        srcSet={[480, 960, 1600].map((w) => `${url(w)} ${w}w`).join(', ')}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        className={className}
        title={`Foto de ${photo.photographer} en Unsplash`}
      />
    </figure>
  )
}

/**
 * Vídeo de fondo decorativo (Pixabay, rehospedado como piden sus términos).
 * - Sin sonido, en bucle, playsInline; aria-hidden porque no aporta información.
 * - No descarga nada hasta que la sección está cerca de la pantalla (IntersectionObserver),
 *   y se pausa al salir de ella.
 * - Con prefers-reduced-motion no se reproduce: queda la imagen fija (poster).
 */
export function BgVideo({ src, poster, className }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = src
          v.play().catch(() => {})
        } else v.pause()
      },
      { rootMargin: '200px 0px' },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [src])
  return <video ref={ref} poster={poster} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} className={className} />
}

export function A({ link, className, children }: { link: Link; className?: string; children?: ReactNode }) {
  return (
    <a href={link.href} className={className} {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children ?? link.label}
      {link.external && <span className="sr-only"> (se abre en otra pestaña)</span>}
    </a>
  )
}

interface HeadProps {
  eyebrow?: string
  title?: string
  intro?: string
  align?: 'start' | 'center'
  className?: string
}

/** Rasgo distintivo de Dentisalud: palabra con subrayado en forma de sonrisa (estilos en global.css). */
export function Smile({ children }: { children: ReactNode }) {
  return (
    <span className="smile">
      {children}
      <svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M2 3 C 25 11, 75 11, 98 3" />
      </svg>
    </span>
  )
}

/** Separador decorativo con la misma curva de la sonrisa. */
export function SmileDivider({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true" focusable="false" className={cn('smile-divider', className)}>
      <path d="M4 4 C 50 18, 150 18, 196 4" />
    </svg>
  )
}

/**
 * Convierte "Todo lo que su *sonrisa* necesita" en texto con <Smile> en la palabra marcada.
 * Así el contenido (content.ts) decide qué palabra lleva el rasgo, sin JSX en los textos.
 */
export function withSmile(text: string): ReactNode {
  const partes = text.split(/\*([^*]+)\*/)
  if (partes.length === 1) return text
  return partes.map((p, i) => (i % 2 === 1 ? <Smile key={i}>{p}</Smile> : p))
}

/** Quita los marcadores *…* para usos en texto plano (aria-label, alt, title). */
export const plain = (text: string): string => text.replace(/\*([^*]+)\*/g, '$1')

/** Cabecera de sección: eyebrow + h2 (con el subrayado-sonrisa) + intro. */
export function SectionHead({ eyebrow, title, intro, align = 'start', className }: HeadProps) {
  if (!title && !eyebrow && !intro) return null
  return (
    <header className={cn('reveal mb-12 max-w-narrow', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      {title && <h2 className="text-3xl">{withSmile(title)}</h2>}
      {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
    </header>
  )
}

/** Icono SVG en línea (WhatsApp / teléfono / flecha), decorativo por defecto. */
export function Icon({ name, className = 'size-5' }: { name: 'whatsapp' | 'phone' | 'arrow' | 'menu' | 'close' | 'star' | 'check' | 'pin' | 'clock' | 'mail'; className?: string }) {
  const p: Record<typeof name, ReactNode> = {
    whatsapp: <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7a11.4 11.4 0 0 1-4.4-3.9c-.6-.8-1-1.8-1-2.7 0-1 .5-1.6.8-1.9.2-.2.5-.3.6-.3h.5c.1 0 .4 0 .6.5l.8 2c.1.1.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2Z" fill="currentColor" />,
    phone: <path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" fill="currentColor" />,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
    close: <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
    star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.5 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" fill="currentColor" />,
    check: <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />,
    pin: <path d="M12 21s-7-6.1-7-11.5a7 7 0 1 1 14 0C19 14.9 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" fill="currentColor" />,
    clock: <path d="M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
    mail: <path d="M4 6h16v12H4V6Zm0 0 8 7 8-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />,
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
      {p[name]}
    </svg>
  )
}

export const waLink = (number: string, message?: string): string =>
  `https://wa.me/${number.replace(/\D/g, '')}${message ? `?text=${encodeURIComponent(message)}` : ''}`
