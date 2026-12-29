// El arco de ángulo de docs/brand.md, dibujado sobre una foto, y el muro de bloque del local.
import type { ImageRef } from './types'
import { Pic, cn } from './ui'

type P = readonly [number, number]

interface Props {
  image: ImageRef
  /** Tamaño del recorte en las mismas unidades que las articulaciones. */
  ancho: number
  alto: number
  /** Articulación donde se abre el ángulo y los dos extremos que lo forman. */
  vertice: P
  a: P
  b: P
  radio: number
  /** Solo con la persona de perfil: si no, la cifra no sería real. No es un «ángulo ideal». */
  cifra?: boolean
  priority?: boolean
  sizes: string
  className?: string
}

export function FotoAngulo({ image, ancho, alto, vertice: v, a, b, radio, cifra = false, priority, sizes, className }: Props) {
  const a1 = Math.atan2(a[1] - v[1], a[0] - v[0])
  let d = Math.atan2(b[1] - v[1], b[0] - v[0]) - a1
  if (d > Math.PI) d -= 2 * Math.PI
  if (d < -Math.PI) d += 2 * Math.PI
  const punto = (t: number, r = radio): P => [v[0] + r * Math.cos(t), v[1] + r * Math.sin(t)]
  const ini = punto(a1)
  const fin = punto(a1 + d)
  const txt = punto(a1 + d / 2, radio + 75)
  return (
    <div className={cn('relative overflow-hidden', className)}>
      <Pic image={image} sizes={sizes} priority={priority} className="absolute inset-0 size-full object-cover" />
      {/* «slice» encuadra igual que object-cover: el arco no se despega de la foto */}
      <svg aria-hidden="true" viewBox={`0 0 ${ancho} ${alto}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full text-accent">
        <path d={`M${a[0]} ${a[1]}L${v[0]} ${v[1]}L${b[0]} ${b[1]}`} fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="4 12" strokeLinecap="round" />
        <circle cx={v[0]} cy={v[1]} r="11" fill="currentColor" />
        <path className="arco" pathLength="1" d={`M${ini[0]} ${ini[1]}A${radio} ${radio} 0 0 ${d > 0 ? 1 : 0} ${fin[0]} ${fin[1]}`} fill="none" stroke="currentColor" strokeWidth="9" />
        {cifra && (
          <text x={txt[0]} y={txt[1]} textAnchor="middle" dominantBaseline="middle" fill="currentColor" fontSize="76" className="display">
            {Math.round((Math.abs(d) * 180) / Math.PI)}°
          </text>
        )}
      </svg>
    </div>
  )
}

/** Muro de bloque del local, como fondo. */
export function Muro({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={cn('absolute inset-0 size-full text-inverse-2', className)}>
      <defs>
        <pattern id="bloque" width="120" height="96" patternUnits="userSpaceOnUse">
          <path d="M0 1h120M0 49h120M1 0v48M61 48v48" stroke="currentColor" strokeWidth="2" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#bloque)" />
    </svg>
  )
}
