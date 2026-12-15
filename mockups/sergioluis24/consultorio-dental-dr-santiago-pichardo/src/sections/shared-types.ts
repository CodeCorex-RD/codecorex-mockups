// API común de las secciones. Idéntica en Astro (.astro) y en Vite (.tsx).
// La única diferencia es el tipo de imagen, `Img`:
//   - Astro: ImageMetadata (import foto from '../assets/foto.jpg')
//   - Vite:  Picture de vite-imagetools (import foto from '../assets/foto.jpg?as=picture&…')
// Cada stack reexporta estos tipos fijando Img (ver src/sections/types.ts de su plantilla).

export interface Link {
  label: string
  href: string
  /** Abre en otra pestaña con rel="noopener" (WhatsApp y Maps). */
  external?: boolean
}

export interface ImageRef<Img> {
  src: Img
  alt: string
}

export interface SectionBase {
  /** id del <section>, para anclas del menú (#servicios). */
  id?: string
  eyebrow?: string
  title?: string
  intro?: string
}

export interface NavbarProps {
  variant?: 'bar' | 'centered' | 'minimal'
  brand: string
  /** SVG o imagen del logo del CLIENTE (nunca de terceros). Si falta, se muestra el nombre. */
  logoSrc?: string
  links: Link[]
  cta: Link
}

export interface HeroProps<Img> extends SectionBase {
  variant?: 'split' | 'fullbleed' | 'statement'
  title: string
  subtitle: string
  primaryCta: Link
  secondaryCta?: Link
  image?: ImageRef<Img>
  /** Dato destacado (p. ej. teléfono o "Abierto hoy hasta las 20:00"). La variante statement lo hace protagonista. */
  highlight?: string
}

export interface Stat { value: string; label: string }
export interface SocialProofProps extends SectionBase {
  variant?: 'stats' | 'rating' | 'badges'
  stats?: Stat[]
  rating?: { score: string; count: string; source: string; quote?: string; author?: string }
  /** Certificaciones o garantías en texto. Nada de logos de terceros. */
  badges?: string[]
}

export interface Benefit { title: string; text: string }
export interface BenefitsProps<Img> extends SectionBase {
  variant?: 'list' | 'feature' | 'split'
  items: Benefit[]
  image?: ImageRef<Img>
}

export interface Service<Img> { title: string; text: string; price?: string; image?: ImageRef<Img>; link?: Link }
export interface ServicesProps<Img> extends SectionBase {
  variant?: 'grid' | 'rows' | 'menu'
  items: Service<Img>[]
}

export interface Step { title: string; text: string }
export interface HowItWorksProps extends SectionBase {
  variant?: 'steps' | 'timeline'
  steps: Step[]
}

export interface Testimonial { quote: string; author: string; role?: string; source?: string }
export interface TestimonialsProps extends SectionBase {
  variant?: 'quotes' | 'featured'
  items: Testimonial[]
}

export interface GalleryProps<Img> extends SectionBase {
  variant?: 'grid' | 'masonry' | 'strip'
  images: ImageRef<Img>[]
}

export interface Plan { name: string; price: string; period?: string; features: string[]; cta: Link; featured?: boolean }
export interface PricingProps extends SectionBase {
  variant?: 'cards' | 'table'
  plans: Plan[]
  note?: string
}

export interface Faq { q: string; a: string }
export interface FaqProps extends SectionBase {
  variant?: 'accordion' | 'twocol'
  items: Faq[]
}

export interface CtaFinalProps extends SectionBase {
  variant?: 'band' | 'split'
  title: string
  primaryCta: Link
  secondaryCta?: Link
}

export interface ContactProps extends SectionBase {
  variant?: 'split' | 'stacked'
  /** Número en formato internacional sin signos, p. ej. 18095551234. */
  whatsapp?: string
  whatsappMessage?: string
  phone?: string
  email?: string
  address?: string
  hours?: string[]
  mapsUrl?: string
  /** Campos del formulario; por defecto nombre, teléfono y mensaje. */
  fields?: ('name' | 'phone' | 'email' | 'service' | 'message')[]
  services?: string[]
}

export interface FooterProps {
  variant?: 'simple' | 'columns'
  brand: string
  tagline?: string
  columns?: { title: string; links: Link[] }[]
  legal?: string
  /** Enlace a créditos de imágenes (CREDITS.md publicado o sección). */
  creditsHref?: string
}
