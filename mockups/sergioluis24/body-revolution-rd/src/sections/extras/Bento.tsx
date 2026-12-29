import type { ReactNode } from 'react'
import { A, cn } from '../ui'
import type { Service } from '../types'

/**
 * Rejilla bento (0 KB): celdas de tamaños distintos en una retícula de 4 columnas. La primera celda es la
 * destacada (2×2, con foto si la hay) y el resto alterna anchos. Para servicios, beneficios o «por qué elegirnos»
 * con 4–7 elementos. Alternativa a la rejilla uniforme y a las pestañas de los primeros mockups.
 * Tamaños: 'grande' (2×2), 'ancha' (2×1), 'normal' (1×1). Si no los indicas, se reparten solos sin huecos (4–7 elementos).
 */
// Copia del proyecto: la celda grande recibe la foto como nodo (`media`), aquí una UnsplashPic.
type Celda = Omit<Service, 'image'> & { media?: ReactNode; tam?: 'grande' | 'ancha' | 'normal'; tono?: 'surface' | 'primary' | 'inverse' }

// Repartos que llenan la retícula de 4 columnas sin huecos, según cuántos elementos haya.
const g = 'grande', n = 'normal', w = 'ancha'
const AUTO: Record<number, Celda['tam'][]> = {
  4: [g, n, n, w],
  5: [g, n, n, n, n],
  6: [g, n, n, w, w, w],
  7: [g, n, n, w, n, n, w],
}

export function Bento({ items }: { items: Celda[] }) {
  return (
    <ul className="grid auto-rows-[minmax(11rem,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((it, i) => {
        const tam = it.tam ?? (AUTO[items.length] ?? AUTO[7])[i % 7] ?? 'normal'
        const tono = it.tono ?? (i === 0 ? 'inverse' : 'surface')
        const foto = tam === 'grande' ? it.media : undefined
        return (
          <li
            key={it.title}
            className={cn(
              'relative flex flex-col justify-end overflow-hidden rounded-lg border p-6',
              tam === 'grande' && 'sm:col-span-2 lg:row-span-2',
              tam === 'ancha' && 'sm:col-span-2',
              tono === 'surface' && 'border-border bg-surface',
              tono === 'primary' && 'border-transparent bg-primary text-on-primary',
              tono === 'inverse' && 'border-transparent bg-inverse text-on-inverse',
            )}
          >
            {foto ? (
              <>
                <div className="absolute inset-0 [&_figure]:h-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover">{foto}</div>
                {/* Capa para el contraste del texto sobre la foto (peor caso: foto blanca) */}
                <div className="absolute inset-0 bg-inverse/75" aria-hidden="true" />
              </>
            ) : null}
            <div className="relative">
              <h3 className={cn(tam === 'grande' ? 'text-3xl' : 'text-xl')}>{it.title}</h3>
              <p className={cn('mt-2 text-sm', tono === 'surface' ? 'text-muted' : 'opacity-90')}>{it.text}</p>
              {it.price ? <p className="mt-3 text-sm font-semibold">{it.price}</p> : null}
              {it.link ? <A link={it.link} className="mt-4 inline-block py-2 text-sm font-semibold underline underline-offset-4" /> : null}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
