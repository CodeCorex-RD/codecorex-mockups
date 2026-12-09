// Tipos de las secciones para Vite + React: los compartidos con Img = Picture (vite-imagetools).
import type * as S from './shared-types'
import type { Picture } from './ui'

export type { Link, Stat, Benefit, Step, Testimonial, Plan, Faq, NavbarProps, SocialProofProps, HowItWorksProps, TestimonialsProps, PricingProps, FaqProps, CtaFinalProps, ContactProps, FooterProps } from './shared-types'
export type ImageRef<I = Picture> = S.ImageRef<I>
export type HeroProps = S.HeroProps<Picture>
export type BenefitsProps = S.BenefitsProps<Picture>
export type Service = S.Service<Picture>
export type ServicesProps = S.ServicesProps<Picture>
export type GalleryProps = S.GalleryProps<Picture>
