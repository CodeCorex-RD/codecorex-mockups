import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'

// base './' → rutas relativas: el build funciona bajo cualquier subcarpeta
// (GitHub Pages /<repo>/<socio>/<empresa>/) sin conocer la URL final.
// Si mockup.config.json define otro basePath, úsalo aquí.
export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    imagetools({
      // Por defecto, toda imagen importada con ?as=picture sale en AVIF + WebP + JPG a 3 anchos.
      // Si la URL ya fija anchos o formato, se respetan:
      //   - retratos pequeños (p. ej. 220px):   foto.png?w=220&as=picture   (no se agrandan)
      //   - imágenes con transparencia:          foto.png?format=avif;webp;png&as=picture (JPG pierde el alfa)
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
