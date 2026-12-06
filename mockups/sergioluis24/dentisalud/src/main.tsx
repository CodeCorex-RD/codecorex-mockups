import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fraunces con los ejes de peso y SOFT (brand.md: SOFT 100 en titulares)
import '@fontsource-variable/fraunces/soft.css'
import '@fontsource-variable/figtree'
import './styles/global.css'
import { App } from './App'
import { initReveal } from './lib/reveal'

const root = document.getElementById('root')
if (!root) throw new Error('No se encontró #root en index.html')

// Landing de una sola página: sin router (solo anclas #seccion).
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

requestAnimationFrame(() => initReveal())
