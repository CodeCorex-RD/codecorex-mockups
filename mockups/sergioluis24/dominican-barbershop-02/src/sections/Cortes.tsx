import { Cabecera, Provisional } from './piezas'

/** Cortes: rejilla de fotos del trabajo. Hoy, espacios reservados + enlace a su Instagram, donde está el trabajo real. */
export function Cortes({ instagram, handle }: { instagram: string; handle: string }) {
  const tipos = ['Fade bajo', 'Barba a navaja', 'Rizos', 'Fade alto', 'Corte + barba', 'Diseño']
  return (
    <section id="cortes" className="bg-surface py-section">
      <div className="container-page">
        <Cabecera eyebrow="Cortes" title="El trabajo habla" intro="Aquí irán las fotos de sus cortes. Mientras tanto, el trabajo está en su Instagram." />
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {tipos.map((t) => (
            <li key={t} className="reveal">
              <Provisional etiqueta={t} className="aspect-square w-full" />
            </li>
          ))}
        </ul>
        <a href={instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-8">
          Ver más en {handle}<span className="sr-only"> (se abre en otra pestaña)</span>
        </a>
      </div>
    </section>
  )
}
