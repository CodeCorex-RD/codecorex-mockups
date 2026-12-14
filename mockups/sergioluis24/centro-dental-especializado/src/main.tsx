import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// brand.md: Zilla Slab 500/600 en titulares (no es variable) y Public Sans variable en el cuerpo.
// Las dos se precargan en index.html.
import '@fontsource/zilla-slab/500.css'
import '@fontsource/zilla-slab/600.css'
import '@fontsource-variable/public-sans'
import './styles/global.css'
import { App } from './App'

const root = document.getElementById('root')
if (!root) throw new Error('No se encontró #root en index.html')

// Landing de una sola página: sin router (solo anclas #seccion).
// initReveal se llama en un useEffect de App, cuando React ya pintó las secciones.
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
