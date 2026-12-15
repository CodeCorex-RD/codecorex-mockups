import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import { App } from './App.tsx'
import './styles.css'

const root = document.getElementById('root')
if (!root) throw new Error('No se encontró #root en index.html')

// HashRouter (no BrowserRouter): GitHub Pages no reescribe rutas, así que
// /#/contacto funciona al recargar o al compartir el enlace.
createRoot(root).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
