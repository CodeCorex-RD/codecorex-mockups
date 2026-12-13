import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'

// base './' → rutas relativas: el build funciona bajo /<repo>/<socio>/<empresa>/
// en GitHub Pages sin conocer la URL final.
export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    imagetools({
      // Toda imagen importada con ?as=picture sale en AVIF + WebP + JPG. Si la URL ya fija
      // anchos (w=…) o formato (format=…), se respetan: los retratos miden 220px y no se agrandan,
      // y las imágenes con transparencia (hero) piden PNG como respaldo en lugar de JPG.
      defaultDirectives: (url) => {
        if (!url.searchParams.has('as')) return new URLSearchParams()
        const d = new URLSearchParams({ quality: '72' })
        if (!url.searchParams.has('format')) d.set('format', 'avif;webp;jpg')
        if (!url.searchParams.has('w')) d.set('w', '480;960;1600')
        return d
      },
    }),
  ],
  build: {
    assetsInlineLimit: 2048,
  },
})
