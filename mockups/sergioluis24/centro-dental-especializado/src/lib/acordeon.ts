// Despliegue animado para <details data-acordeon> (≈0.6 KB). Mantiene el <details> nativo
// (teclado, lector de pantalla, búsqueda en la página) y anima la altura del cuerpo al abrir y cerrar.
// - Solo uno abierto a la vez dentro del mismo contenedor (sin el atributo `name`, que cerraría
//   los demás de golpe y cortaría su animación).
// - Con prefers-reduced-motion: reduce no intercepta nada: abre y cierra al instante.
// Marcado: <details data-acordeon><summary>…</summary><div data-acordeon-cuerpo>…</div></details>
// Uso en React: useEffect(() => initAcordeon(ref.current!), [])

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'

function duracion(): number {
  const v = getComputedStyle(document.documentElement).getPropertyValue('--dur-slow').trim()
  const ms = v.endsWith('ms') ? parseFloat(v) : v.endsWith('s') ? parseFloat(v) * 1000 : NaN
  return Number.isFinite(ms) ? ms : 320
}

export function initAcordeon(root: HTMLElement): () => void {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const items = [...root.querySelectorAll<HTMLDetailsElement>('details[data-acordeon]')]
  const anim = new WeakMap<HTMLDetailsElement, Animation>()
  // Estado de destino mientras anima: un segundo clic a mitad de animación invierte el sentido.
  const destino = new WeakMap<HTMLDetailsElement, boolean>()
  const abierto = (d: HTMLDetailsElement) => destino.get(d) ?? d.open

  const animar = (d: HTMLDetailsElement, abrir: boolean) => {
    const cuerpo = d.querySelector<HTMLElement>('[data-acordeon-cuerpo]')
    if (!cuerpo) return
    // Si ya estaba animando, se parte de la altura actual (sin saltos al invertir el sentido).
    const enCurso = anim.has(d)
    const actual = cuerpo.getBoundingClientRect().height
    anim.get(d)?.cancel()
    if (abrir) d.open = true
    d.dataset.estado = abrir ? 'abriendo' : 'cerrando' // el icono gira ya al empezar a cerrar
    const alto = cuerpo.scrollHeight
    const desde = enCurso ? actual : abrir ? 0 : alto
    const a = cuerpo.animate(
      [{ height: `${desde}px`, opacity: abrir ? 0 : 1 }, { height: abrir ? `${alto}px` : '0px', opacity: abrir ? 1 : 0 }],
      { duration: duracion(), easing: EASE },
    )
    cuerpo.style.overflow = 'hidden'
    anim.set(d, a)
    destino.set(d, abrir)
    a.onfinish = () => {
      cuerpo.style.overflow = ''
      if (!abrir) d.open = false
      anim.delete(d)
      destino.delete(d)
      delete d.dataset.estado
    }
  }

  const onClick = (e: Event) => {
    const summary = (e.target as Element).closest('summary')
    const d = summary?.parentElement
    if (!summary || !(d instanceof HTMLDetailsElement) || !items.includes(d) || reduce.matches) return
    e.preventDefault()
    if (abierto(d)) return animar(d, false)
    for (const otro of items) if (otro !== d && abierto(otro)) animar(otro, false)
    animar(d, true)
  }

  root.addEventListener('click', onClick)
  return () => root.removeEventListener('click', onClick)
}
