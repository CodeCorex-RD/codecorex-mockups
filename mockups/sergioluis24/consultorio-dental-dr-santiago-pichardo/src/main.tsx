import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// brand.md: Instrument Serif 400 (normal e itálica) en titulares y Manrope variable en el cuerpo.
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource-variable/manrope'
import './styles/global.css'
import { App } from './App'

const root = document.getElementById('root')
if (!root) throw new Error('No se encontró #root en index.html')

// Landing de una sola página (anclas). initReveal va en un useEffect de App.
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
