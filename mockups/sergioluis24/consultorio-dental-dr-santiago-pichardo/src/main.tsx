import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// brand.md: Instrument Serif 400 (normal y cursiva; no es variable) en titulares y Manrope variable
// en el cuerpo. Las dos se precargan en index.html.
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource-variable/manrope'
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
