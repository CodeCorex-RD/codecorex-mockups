import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'

// La foto del hero se importa desde JS: sin esta precarga, el navegador la descubre tarde (LCP).
// El orden por peso coincide con el de los anchos 480, 800 y 1200 de imagetools.
function precargaHero(): Plugin {
  return {
    name: 'precarga-hero',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, { bundle }) {
        const avif = Object.values(bundle ?? {})
          .flatMap((f) => (f.type === 'asset' && /hero-sentadilla.*\.avif$/.test(f.fileName) ? [{ url: `./${f.fileName}`, peso: f.source.length }] : []))
          .sort((a, b) => a.peso - b.peso)
        if (avif.length !== 3) throw new Error(`precarga-hero: se esperaban 3 AVIF del hero y hay ${avif.length}`)
        const imagesrcset = avif.map((f, i) => `${f.url} ${[480, 800, 1200][i]}w`).join(', ')
        return [{ tag: 'link', attrs: { rel: 'preload', as: 'image', type: 'image/avif', imagesrcset, imagesizes: '(min-width: 1024px) 50vw, 100vw', fetchpriority: 'high' }, injectTo: 'head' }]
      },
    },
  }
}

// base './' → rutas relativas: el build funciona bajo /<repo>/<socio>/<empresa>/
// en GitHub Pages sin conocer la URL final.
export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    precargaHero(),
    // Las imágenes importadas con ?as=picture salen en AVIF + WebP + JPG a varios anchos.
    imagetools({
      defaultDirectives: (url) => {
        if (!url.searchParams.has('as')) return new URLSearchParams()
        const d = new URLSearchParams({ quality: '65' })
        if (!url.searchParams.has('format')) d.set('format', 'avif;webp;jpg')
        if (!url.searchParams.has('w')) d.set('w', '480;800;1200')
        return d
      },
    }),
  ],
})
