// Revelado de .reveal con IntersectionObserver (≈0.4 KB). Añade .is-visible una vez por elemento.
// - Vite + React: llámalo en un useEffect de App, cuando React ya pintó TODAS las secciones:
//     useEffect(() => initReveal(), [])
//   NO en main.tsx con requestAnimationFrame: puede correr antes del commit de React, no encuentra
//   los .reveal y quedan invisibles para siempre (bug real en Dentisalud, detectado por mockup-audit).
// - Astro: <script> import '../lib/reveal'; </script> en el layout (el HTML ya está en el DOM).

export function initReveal(root: ParentNode = document): void {
  document.documentElement.classList.add('js')
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    root.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible')
          io.unobserve(e.target)
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
  )
  root.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => io.observe(el))
}

// Astro (HTML estático): se inicia solo al cargar. En Vite + React, al importarse antes de que
// React pinte, no encuentra elementos y no hace nada: el useEffect de App es el que cuenta.
if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initReveal())
  else initReveal()
}
