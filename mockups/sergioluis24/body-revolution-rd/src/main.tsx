import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// brand.md: Young Serif 400 (único peso) en titulares y Familjen Grotesk variable en el cuerpo.
import '@fontsource/young-serif/400.css'
import '@fontsource-variable/familjen-grotesk'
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
