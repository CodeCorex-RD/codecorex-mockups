// Fallback de .reveal para navegadores sin scroll-driven animations (≈0.4 KB).
// Astro: <script> import '../lib/reveal'; </script> en el layout.
// Vite: import './lib/reveal' en main.tsx (después de montar React).

export function initReveal(root: ParentNode = document): void {
  // Dentisalud: siempre IntersectionObserver (ver sections.css), también con scroll-driven animations.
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

if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initReveal())
  else initReveal()
}
