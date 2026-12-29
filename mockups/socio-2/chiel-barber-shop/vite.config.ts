import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' → rutas relativas: el build funciona bajo /<repo>/<socio>/<empresa>/
// en GitHub Pages sin conocer la URL final.
export default defineConfig({
  base: './',
  plugins: [react()],
})
