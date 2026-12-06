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
      // anchos (w=…), se respetan: los retratos originales miden 220px y no se agrandan.
      defaultDirectives: (url) => {
        if (!url.searchParams.has('as')) return new URLSearchParams()
        const d = new URLSearchParams({ format: 'avif;webp;jpg', quality: '72' })
        if (!url.searchParams.has('w')) d.set('w', '480;960;1600')
        return d
      },
    }),
  ],
  build: {
    assetsInlineLimit: 2048,
  },
})
