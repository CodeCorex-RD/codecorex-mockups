// Tipos para las importaciones de imágenes con vite-imagetools (?as=picture).
declare module '*?as=picture' {
  const picture: import('./sections/ui').Picture
  export default picture
}
declare module '*&as=picture' {
  const picture: import('./sections/ui').Picture
  export default picture
}
// Una sola variante (p. ej. ?w=360&format=webp): devuelve la URL.
declare module '*&format=webp' {
  const src: string
  export default src
}
