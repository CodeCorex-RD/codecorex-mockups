## Diagnóstico del sitio actual (capturas)

**Puntuación: 92 / 100** · Maqueta de rediseño · Consultorio Dental Dr. Santiago Pichardo · 2026-12-15

Capturas: `screens/escritorio-1440.png` (escritorio), `screens/tablet-768.png` (tablet), `screens/movil-390.png` (movil), `screens/menu-movil.png` (movil)

| Categoría | Peso | Nota | Evidencia |
|---|---|---|---|
| Jerarquía y CTA | 20 | 3 · bueno | Titular serif en texto real de 52–112px, completo en todas las anchuras, con 'Escribir por WhatsApp' en turquesa y el teléfono como acción secundaria en el primer pantallazo, también en móvil. El CTA se repite en la barra, en cada uno de los 9 servicios ('Preguntar al doctor', con el mensaje escrito), en el cierre azul y en una barra fija al pie en móvil. |
| Tipografía y legibilidad | 15 | 3 · bueno | Cuerpo en Manrope de 16–17px con interlineado 1.6 y líneas de ~60 caracteres; la serif estrecha solo en titulares de 28px o más; sin mayúsculas sostenidas ni texto justificado. Los servicios son una frase útil cada uno, en una lista con aire. |
| Contraste (medido) | 15 | 2 · correcto | Medido en 6 par(es) de color; el peor es 4.92:1 en enlaces 'Preguntar al doctor' y cursivas azules (--primary-ink sobre --surface-2). |
| Adaptación a móvil | 15 | 3 · bueno | A 390px no hay scroll horizontal; objetivos de 44px; el titular es texto que se adapta (no una imagen reducida); menú a pantalla completa con el CTA; barra fija de WhatsApp. Toda la información de las seis páginas del sitio actual cabe en una página de ~9.400px. |
| Confianza y prueba social | 10 | 2 · correcto | Pruebas reales: el doctor con su nombre y foto en el hero y en su propia sección, su trabajo con un paciente, un caso real antes/después y el 100 % de recomendación en Facebook con enlace. Se retiró todo el contenido falso de la plantilla. No llega a 3 porque no hay testimonios con cita (no se inventan) y quedan marcadores [validar] visibles. |
| Consistencia visual | 10 | 3 · bueno | Dos familias (Instrument Serif y Manrope), dos colores de marca (azul y turquesa) con un solo estilo de botón primario y uno secundario, etiquetas de sección iguales en serif cursiva, radios de 6px y la silueta de diente reservada al retrato del doctor. Toda la interfaz en español. |
| Claridad de la oferta | 10 | 3 · bueno | En el primer pantallazo se sabe quién atiende, qué hace (implantes y estética), dónde (Plaza Corominas) y cómo pedir cita. Los 9 servicios están en la página, con dirección completa, horario y un botón 'Cómo llegar' a Google Maps. |
| Estética y actualidad | 5 | 3 · bueno | Identidad propia y actual: titulares editoriales en serif, retrato en silueta de diente, comparador interactivo, sin recuadros vacíos, plantillas reconocibles ni contenido de demostración. |

### Contraste medido

| Dónde | Texto / fondo | Ratio | AA |
|---|---|---|---|
| cuerpo y titulares (--text sobre --bg) | #0e1a24 / #f7f9fb | 16.69:1 | ✅ |
| texto secundario sobre superficies grises (--muted sobre --surface-2) | #4a5866 / #eef2f6 | 6.48:1 | ✅ |
| botón 'Escribir por WhatsApp' (--on-accent sobre --accent) | #0e1a24 / #46c1b0 | 7.98:1 | ✅ |
| enlaces 'Preguntar al doctor' y cursivas azules (--primary-ink sobre --surface-2) | #0b6ea6 / #eef2f6 | 4.92:1 | ✅ |
| texto del cierre azul '¿Hablamos de su sonrisa?' (--on-primary sobre --primary) | #ffffff / #0b6ea6 | 5.53:1 | ✅ |
| texto de la sección de resultados y del pie (--text-inverse sobre --bg-inverse) | #f7f9fb / #0e1a24 | 16.69:1 | ✅ |

### Hallazgos

- **P2** · Sin testimonios con cita: se añaden cuando el doctor elija y autorice reseñas reales (`screens/escritorio-1440.png`)
- **P2** · Marcadores [validar] visibles (formación, horario de viernes a domingo, seguros, permiso del caso): se retiran al confirmar los datos (`screens/escritorio-1440.png`)
