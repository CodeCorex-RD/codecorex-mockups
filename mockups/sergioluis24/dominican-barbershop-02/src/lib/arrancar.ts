// Arranca las animaciones en bucle (marquesina, poste del hero) con la primera interacción del usuario:
// añade .anim a <html>. Así no compiten con la carga (TBT móvil de Lighthouse: 1,6 s → 160 ms).
// Con reduced motion no hace nada: las animaciones ya están desactivadas en CSS.
export function arrancarAnimaciones(): () => void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  const eventos = ['pointermove', 'pointerdown', 'touchstart', 'scroll', 'keydown'] as const
  const go = () => {
    document.documentElement.classList.add('anim')
    eventos.forEach((e) => window.removeEventListener(e, go))
  }
  eventos.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }))
  return () => eventos.forEach((e) => window.removeEventListener(e, go))
}
