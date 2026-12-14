## Diagnóstico del sitio actual (capturas)

**Puntuación: 92 / 100** · Maqueta de rediseño · Centro Dental Especializado · 2026-12-14

Capturas: `screens/escritorio-1440.png` (escritorio), `screens/tablet-768.png` (tablet), `screens/movil-390.png` (movil), `screens/menu-movil.png` (movil)

| Categoría | Peso | Nota | Evidencia |
|---|---|---|---|
| Jerarquía y CTA | 20 | 3 · bueno | Una acción principal evidente: 'Agenda tu cita por WhatsApp' en verde de la marca en el hero, junto a un titular de 48–76px sobre fondo sólido. Se repite en la barra superior, en cada uno de los 14 servicios (con el mensaje ya escrito), en cada sucursal, en el cierre azul y en una barra fija al pie en móvil. Las acciones secundarias ('Ver servicios', 'Cómo llegar') van en botón de contorno, sin competir. |
| Tipografía y legibilidad | 15 | 3 · bueno | Cuerpo en Public Sans de 16–17px con interlineado 1.6 y líneas limitadas a ~65 caracteres; titulares en Zilla Slab 600 con escala fluida. Sin mayúsculas sostenidas (las etiquetas de sección van en minúscula con una regla verde), sin texto justificado y sin muros de texto: cada servicio tiene una frase y el detalle va a WhatsApp. |
| Contraste (medido) | 15 | 2 · correcto | Medido en 6 par(es) de color; el peor es 4.66:1 en texto del cierre azul '¿Listo para tu cita?' (--on-primary sobre --primary). |
| Adaptación a móvil | 15 | 3 · bueno | A 390px no hay scroll horizontal; objetivos táctiles de 44px (utilidad btn); menú en pantalla completa con el CTA dentro (menu-movil.png); barra fija de WhatsApp al pie; servicios y filtros del equipo en filas deslizables, y los 16 especialistas en carrusel para no alargar la página. Mide ~10.600px frente a ~11.900 de la home actual, con todo el contenido. |
| Confianza y prueba social | 10 | 2 · correcto | Pruebas reales y visibles: nota 4,7 de Google en el hero y en la sucursal, 11 logos de seguros justo después del hero, 16 especialistas con foto, nombre y especialidad, casos antes/después y fotos reales de las sucursales y del laboratorio. No llega a 3 porque no hay testimonios (no se inventan) y quedan marcadores [validar] visibles en casos, equipo y dos respuestas del FAQ. |
| Consistencia visual | 10 | 3 · bueno | Un sistema reconocible: dos familias (Zilla Slab y Public Sans), el azul y el verde exactos del logo, un solo estilo de botón primario (verde con texto azul marino, 2px de radio) y uno secundario de contorno, tarjetas de 4px, etiquetas de sección iguales en todas las secciones y el encuadre clínico repetido solo en las imágenes que 'examinamos'. |
| Claridad de la oferta | 10 | 3 · bueno | En el primer pantallazo se lee qué es (centro dental con todas las especialidades), dónde (Santiago, dos sucursales), desde cuándo (1982) y cómo pedir cita. Los 14 servicios aparecen en la página, con horario y direcciones completas, y el diferencial del laboratorio propio tiene su sección. |
| Estética y actualidad | 5 | 3 · bueno | Identidad propia: slab con carácter, encuadre clínico en verde de la marca, comparador antes/después interactivo y fotos reales a sangre, sin plantillas reconocibles, sin enlaces rotos y con un año de copyright automático. |

### Contraste medido

| Dónde | Texto / fondo | Ratio | AA |
|---|---|---|---|
| cuerpo de texto y titulares (--text sobre --bg) | #0f2233 / #ffffff | 16.19:1 | ✅ |
| texto secundario en las bandas alternas (--muted sobre --surface-2) | #4d5c69 / #f2f6fa | 6.34:1 | ✅ |
| botón principal 'Agenda tu cita por WhatsApp' (--on-accent sobre --accent) | #0f2233 / #8fc643 | 7.96:1 | ✅ |
| enlaces 'Consultar por WhatsApp' y etiquetas de sección (--primary-ink sobre --surface-2) | #13598b / #f2f6fa | 6.83:1 | ✅ |
| texto del cierre azul '¿Listo para tu cita?' (--on-primary sobre --primary) | #ffffff / #0079c1 | 4.66:1 | ✅ |
| texto de la banda del laboratorio y del pie (--text-inverse sobre --bg-inverse) | #f2f6fa / #0f2233 | 14.91:1 | ✅ |

### Hallazgos

- **P2** · Faltan testimonios: se añaden cuando el cliente elija y autorice reseñas reales (`screens/escritorio-1440.png`)
- **P2** · Marcadores [validar] visibles en casos, equipo y FAQ: se retiran al confirmar los datos con el cliente (`screens/escritorio-1440.png`)
- **P2** · El texto blanco del cierre azul cumple AA (4.66:1) pero no AAA; es texto grande o de apoyo (`screens/escritorio-1440.png`)
