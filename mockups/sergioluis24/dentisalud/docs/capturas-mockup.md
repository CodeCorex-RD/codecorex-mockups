## Diagnóstico del sitio actual (capturas)

**Puntuación: 92 / 100** · Mockup Dentisalud (build servido bajo /codecorex-mockups/sergioluis24/dentisalud/) · 2026-12-09

Capturas: `screens/escritorio-1440.png` (escritorio), `screens/tablet-768.png` (tablet), `screens/movil-390.png` (movil), `screens/menu-movil.png` (movil)

| Categoría | Peso | Nota | Evidencia |
|---|---|---|---|
| Jerarquía y CTA | 20 | 3 · bueno | Hero con titular, subtítulo y CTA principal 'Escríbanos por WhatsApp' en turquesa sólido junto a 'Llamar al (809) 226-3494' en contorno. El mismo CTA se repite en el menú, tras los testimonios, en el CTA final y en una barra fija en móvil (escritorio-1440.png, movil-390.png). |
| Tipografía y legibilidad | 15 | 3 · bueno | Cuerpo en Figtree de 16–17px con interlineado 1.6, titulares en Fraunces con escala fluida y sin mayúsculas sostenidas en menús, botones ni tarjetas. Párrafos limitados a un ancho de lectura. |
| Contraste (medido) | 15 | 2 · correcto | Medido en 5 par(es) de color; el peor es 5.7:1 en enlaces y eyebrows (--primary sobre --bg). |
| Adaptación a móvil | 15 | 3 · bueno | Sin desbordamiento horizontal a 390px; barra fija con WhatsApp y Llamar; botones de 44px o más; menú móvil con enlaces grandes y CTA a todo el ancho (menu-movil.png). |
| Confianza y prueba social | 10 | 2 · correcto | 4.8 ★ con 182 reseñas en el hero, las siete doctoras con foto, cargo y frase, y los logos de las 17 ARS. Pero los marcadores visibles '[validar]' en testimonios, precios, seguros y equipo restan credibilidad ante el cliente hasta que se confirmen. |
| Consistencia visual | 10 | 3 · bueno | Un solo sistema: botón sólido turquesa + botón de contorno, radios de 12px en tarjetas y píldora en botones, un set de iconos, todo en español y con los colores de los tokens. |
| Claridad de la oferta | 10 | 3 · bueno | En el primer pantallazo se sabe qué (clínica dental familiar), dónde (Calle Sánchez, Santiago), para quién y cómo contactar; tratamientos agrupados por necesidad, precios y horario a la vista. |
| Estética y actualidad | 5 | 3 · bueno | Diseño actual con identidad propia (subrayado-sonrisa, turquesa de la clínica), fotos reales, vídeo en el CTA, año del pie automático y sin mapa roto. |

### Contraste medido

| Dónde | Texto / fondo | Ratio | AA |
|---|---|---|---|
| cuerpo de texto (--text sobre --bg) | #152525 / #f1fafa | 14.96:1 | ✅ |
| texto secundario (--muted sobre --bg) | #4a5c5c / #f1fafa | 6.65:1 | ✅ |
| botones turquesa (--on-accent sobre --accent) | #022020 / #1fb8b8 | 7:1 | ✅ |
| botón primario y bloques de marca (--on-primary sobre --primary) | #ffffff / #0e6e6d | 6.05:1 | ✅ |
| enlaces y eyebrows (--primary sobre --bg) | #0e6e6d / #f1fafa | 5.7:1 | ✅ |

### Hallazgos

- **P2** · Marcadores '[validar]' visibles en testimonios, precios, seguros y equipo: confirmar con la clínica y quitarlos antes de enseñar la propuesta final (`screens/escritorio-1440.png`)
