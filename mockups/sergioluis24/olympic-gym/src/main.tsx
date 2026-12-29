import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Archivo variable con los ejes wght + wdth (brand.md: display a font-stretch 125%)
import '@fontsource-variable/archivo/wdth.css'
import './styles/global.css'
import { App } from './App'

const root = document.getElementById('root')
if (!root) throw new Error('No se encontró #root en index.html')

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
