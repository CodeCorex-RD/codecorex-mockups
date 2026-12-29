// Tipos para las importaciones de imágenes con vite-imagetools (?as=picture).
declare module '*?as=picture' {
  const picture: import('./sections/ui').Picture
  export default picture
}
declare module '*&as=picture' {
  const picture: import('./sections/ui').Picture
  export default picture
}
