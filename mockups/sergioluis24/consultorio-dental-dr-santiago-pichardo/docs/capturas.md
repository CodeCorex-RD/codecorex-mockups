## Diagnóstico del sitio actual (capturas)

**Puntuación: 28 / 100** · https://drsantiagopichardo.com/ · 2026-12-14

Capturas: `capturas/escritorio-inicio.png` (escritorio), `capturas/escritorio-servicios.png` (escritorio), `capturas/escritorio-nosotros.png` (escritorio), `capturas/escritorio-contact-us.png` (escritorio), `capturas/escritorio-blog.png` (escritorio), `capturas/escritorio-appointments.png` (escritorio), `capturas/movil-inicio.png` (movil), `capturas/movil-servicios.png` (movil), `capturas/movil-nosotros.png` (movil), `capturas/movil-contact-us.png` (movil), `capturas/movil-blog.png` (movil), `capturas/movil-appointments.png` (movil)

| Categoría | Peso | Nota | Evidencia |
|---|---|---|---|
| Jerarquía y CTA | 20 | 1 · deficiente | En escritorio (escritorio-inicio.png) el titular del hero sale cortado por la izquierda en las seis páginas ('S VERDADEROS EXPERTOS EN EL / UIDADO DE / U SONRISA'), porque es una imagen con el texto dentro. El recuadro 'AGENDA TU CITA AHORA' con un botón verde oliva pequeño queda a la derecha, junto al botón flotante de WhatsApp. En móvil (movil-inicio.png) el botón de cita aparece después del banner y de dos bandas grises vacías, y el globo 'Necesitas ayuda?' tapa el título 'AGENDA TU CITA'. Los demás CTA ('Agenda una cita', 'Ver todos los casos') son enlaces de contorno de ~10px. |
| Tipografía y legibilidad | 15 | 1 · deficiente | El cuerpo es gris en peso 300 (fino) de ~15px, en párrafos largos (escritorio-servicios.png, 'Expertos Dentistas'; escritorio-nosotros.png). En la home los párrafos secundarios bajan a ~11px. El menú va en mayúsculas de ~9px con mucho espaciado. El titular principal no es texto sino parte de la imagen del banner. |
| Contraste (medido) | 15 | 0 · ausente o roto | Medido en 5 par(es) de color; el peor es 2.5:1 en texto blanco de la banda verde oliva del pie con teléfono y email, en todas las páginas. 2 par(es) con color estimado a ojo. |
| Adaptación a móvil | 15 | 1 · deficiente | A 390px (movil-inicio.png) el banner del hero es la misma imagen de escritorio reducida, con texto ilegible por su tamaño, entre dos bandas grises vacías. La home mide ~8.460px y Servicios ~9.800px de alto (movil-servicios.png), con nueve tarjetas apiladas con foto y una línea de texto. El globo de WhatsApp tapa contenido. |
| Confianza y prueba social | 10 | 0 · ausente o roto | El sitio conserva contenido de demostración de la plantilla que lo contradice: 'Nuestro Equipo' (escritorio-nosotros.png) muestra una foto de banco de imágenes con nueve personas y cuatro doctores inventados en inglés ('Dr. David Fisher', 'Dr. Maria Zavatova', 'Dr. Susan Kimmel', 'Dr. James Law, General and Implant Dentist'); 'Nuestros Casos e Historias' (escritorio-inicio.png) usa retratos de stock con 'Samantha J.', 'Jennifer P.' y 'Marrie-Anne D.'; y la página de citas (escritorio-appointments.png) dice 'Book Your Appointment Online. The No. 1 South London tram goes right past our door'. Las pruebas reales (foto del doctor, fotos del consultorio, dirección) quedan anuladas por estas. |
| Consistencia visual | 10 | 1 · deficiente | Cuatro familias de color sin sistema: degradado turquesa del banner, títulos azules, botones verde oliva, y naranja/salmón en el formulario de citas y en los botones del blog (escritorio-blog.png). Tres estilos de botón (oliva sólido, contorno fino, salmón) y mezcla de idiomas en la interfaz: 'Submit', 'Contact Form', 'Clinical case', 'Testimonial', y direcciones /contact-us y /appointments. |
| Claridad de la oferta | 10 | 2 · correcto | Se entiende qué es (consultorio dental en Santiago) y la página de contacto (escritorio-contact-us.png) da dirección completa (Calle Restauración 57, Plaza Corominas, suite 104), teléfono 809-582-3934 y horario (lunes a jueves, 8:45 a.m.–6 p.m.). Pero los servicios se describen con una frase genérica cada uno ('Porque mereces tener unos dientes que te representen'), no se nombran los seguros ('aceptamos todos los seguros dentales', sin lista) y 'Como llegar' no tiene mapa ni enlace. |
| Estética y actualidad | 5 | 1 · deficiente | Plantilla de WordPress con WPBakery y Slider Revolution (81 scripts en la home) sin terminar de adaptar: textos y fotos de demostración, recuadros blancos decorativos flotando sin contenido (escritorio-inicio.png, escritorio-nosotros.png), el titular dentro de una imagen y una sección 'Como llegar' vacía. |

### Contraste medido

| Dónde | Texto / fondo | Ratio | AA |
|---|---|---|---|
| párrafos del cuerpo (peso 300, ~15.75px; color computado) | #515050 / #ffffff | 8.04:1 | ✅ |
| títulos azules grandes ('Agenda tu cita ahora', 'Nuestros Casos'; color computado) (grande) | #1187c5 / #ffffff | 3.97:1 | ✅ |
| subtítulo pequeño 'Empieza el Cambio de tu Vida' bajo el CTA (15.75px; color computado) | #1187c5 / #ffffff | 3.97:1 | ❌ |
| texto blanco de la banda verde oliva del pie con teléfono y email, en todas las páginas | #ffffff / #9aad35 | 2.5:1 | ❌ |
| botón 'AGENDAR CITA' verde oliva del hero | #ffffff / #9aa833 | 2.62:1 | ❌ |

### Hallazgos

- **P0** · 'Nuestro Equipo' muestra una foto de banco de imágenes y cuatro doctores inventados de la plantilla (Dr. David Fisher, Dr. Maria Zavatova…) (`capturas/escritorio-nosotros.png`)
- **P0** · Casos con retratos de stock y nombres de demostración (Samantha J., Jennifer P., Marrie-Anne D.) (`capturas/escritorio-inicio.png`)
- **P0** · La página de citas está en inglés y conserva el texto de la plantilla: 'The No. 1 South London tram goes right past our door' (`capturas/escritorio-appointments.png`)
- **P0** · Contraste 3.97:1 (#1187c5 sobre #ffffff) en subtítulo pequeño 'Empieza el Cambio de tu Vida' bajo el CTA (15.75px; color computado): no cumple AA (4.5:1). (`capturas/escritorio-inicio.png`)
- **P0** · Contraste 2.5:1 (#ffffff sobre #9aad35) en texto blanco de la banda verde oliva del pie con teléfono y email, en todas las páginas: no cumple AA (4.5:1). Color estimado a ojo: verificar con el CSS o un cuentagotas. (`capturas/escritorio-contact-us.png`)
- **P0** · Contraste 2.62:1 (#ffffff sobre #9aa833) en botón 'AGENDAR CITA' verde oliva del hero: no cumple AA (4.5:1). Color estimado a ojo: verificar con el CSS o un cuentagotas. (`capturas/escritorio-inicio.png`)
- **P1** · El titular del hero, dentro de una imagen, sale cortado por la izquierda a 1440px en todas las páginas (`capturas/escritorio-inicio.png`)
- **P1** · En móvil, el botón de cita queda tras el banner y dos bandas grises; el globo de WhatsApp tapa 'AGENDA TU CITA' (`capturas/movil-inicio.png`)
- **P1** · Cuerpo gris fino (peso 300) de ~15px en párrafos largos; secundarios de ~11px; menú en mayúsculas de ~9px (`capturas/escritorio-servicios.png`)
- **P1** · Home de ~8.460px y Servicios de ~9.800px en móvil; el banner es la imagen de escritorio reducida (`capturas/movil-servicios.png`)
- **P1** · Turquesa, azul, verde oliva y naranja sin sistema; interfaz en inglés y español ('Submit', 'Contact Form', 'Clinical case') (`capturas/escritorio-blog.png`)
- **P1** · Plantilla sin adaptar: recuadros decorativos vacíos, contenido de demostración y 81 scripts en la home (`capturas/escritorio-nosotros.png`)
- **P2** · Servicios con una frase genérica cada uno, seguros sin nombrar y 'Como llegar' sin mapa ni enlace (`capturas/escritorio-contact-us.png`)
