# Brief — Dentisalud

> Generado el 2026-12-06. Leyenda: ✅ Confirmado (con fuente) · ⚠️ Supuesto (indica en qué te basas) · ❓ Desconocido (preguntar al cliente)
>
> Encargo: **rediseño** del sitio actual (https://dentisalud.com.do/) para ofrecérselo a la clínica. Hay 6 capturas de escritorio del sitio actual en `capturas/`.

## Ficha para el preflight

- **Interactividad:** media: formulario de cita con selector de tratamiento, tratamientos filtrables por necesidad y FAQ desplegable. Sin agenda con calendario.
- **Páginas:** una. El sitio actual reparte en 5 páginas lo que un paciente necesita para decidir; la propuesta lo reúne en una landing.
- **CTA principal:** WhatsApp: (849) 220-6500 ⚠️ (es el número del botón flotante del sitio, distinto de los teléfonos publicados; validar). Secundario: llamar al (809) 226-3494 ✅.
- **Marco de copy:** AIDA. Casi todo lo que ofrecen (estética, ortodoncia, implantes, revisiones familiares) es una compra por elección entre clínicas. La urgencia (dolor, endodoncia) se trata como una sección, no como el marco.

## 1. Resumen del negocio

| Dato | Valor | Estado | Fuente |
|---|---|---|---|
| Rubro | Clínica odontológica multiespecialidad + cosmética facial | ✅ | Sitio, `escritorio-tratamientos.png` |
| Servicios / productos | Odontología general y familiar, blanqueamiento, ortodoncia, endodoncia, odontopediatría, cirugía e implantes, periodoncia, neuromasticación, radiografía panorámica, prótesis, odontología estética, cosmética facial (botox, ácido hialurónico) | ✅ | Sitio, `escritorio-tratamientos.png`, `escritorio-home.png` |
| Precios publicados | Implante RD$25,000 (con seguro) / RD$30,000 (sin seguro); corona igual; blanqueamiento RD$12,000 (Philips Zoom); ortodoncia: consulta RD$1,500, brackets arriba RD$6,950, abajo RD$6,950, cuota mensual RD$2,500 | ✅ (de 2021) | `escritorio-promociones.png`. Publicados el 5 de marzo de 2021: ❓ vigencia |
| Ubicación / zona de servicio | Calle Sánchez No. 78, Santiago de los Caballeros 51000 | ✅ | Sitio + Dominican Dental Guide |
| Horario | Lun–vie 8:00–18:00 · sáb 8:00–12:00 · dom cerrado | ✅ | `escritorio-contacto.png` + Dominican Dental Guide (perfil de Google) |
| Teléfono / WhatsApp | (809) 226-3494 · (829) 724-3494 · WhatsApp (849) 220-6500 | ✅ / ⚠️ | Sitio. El bloque del mapa dice 226-**3493**: ❓ cuál es el correcto. El WhatsApp sale del enlace wa.me del botón flotante |
| Email | info@dentisalud.com.do | ✅ | Sitio |
| Redes | Instagram @dentisaludsantiago · Facebook /dentisaludrd · YouTube | ✅ | Enlaces del sitio |
| Reseñas (nota · n.º) | 4.8 ★ · 182 reseñas en Google | ✅ | Dominican Dental Guide (nota registrada en julio 2026) |
| Seguros | 18 ARS: Primera, Humano, MetaSalud, Yunen, Reservas, Semunased, SIMAG, ASEMAP, Universal, APS, Renacer, Asistanet, La Monumental, CMD, Plan Salud Banco Central, Mapfre Salud, GMA | ✅ | `escritorio-sobre-nosotros.png` |
| Equipo | 7 odontólogas. Dra. Dinarda Vargas (fundadora y directora clínica, odontóloga desde 1994) y Dra. Nathalie Rodríguez (CEO, prostodoncia e implantología, desde 2012) | ✅ | `escritorio-home.png`, `escritorio-sobre-nosotros.png` |
| Trayectoria | El sitio dice 16 años, 26 años y "más de 20 años" en sitios distintos; 50,000 pacientes | ⚠️ | Contradictorio. Con la fundadora ejerciendo desde 1994, cualquiera es posible: ❓ año de fundación |
| Sitio actual | WordPress 5.3 (tema Etalon + WPBakery + Revolution Slider), © 2021 | ✅ | HTML del sitio |
| Identidad visual existente | Turquesa `#1fb8b8`, gris `#2f2f2f` en titulares; logo: diente caricaturizado con el pulgar arriba sobre una placa turquesa con "DENTISALUD" en serif itálica; tipografías Poppins, Montserrat y Open Sans | ✅ | CSS del sitio, capturas. Logo en vector: ❓ |

## 1b. Diagnóstico del sitio actual

**Puntuación: 33 / 100** · https://dentisalud.com.do/ · 2026-12-06

Capturas: `capturas/escritorio-home.png`, `escritorio-sobre-nosotros.png`, `escritorio-tratamientos.png`, `escritorio-promociones.png`, `escritorio-contacto.png`, `escritorio-modal-cita.png` (todas de escritorio).

| Categoría | Peso | Nota | Evidencia |
|---|---|---|---|
| Jerarquía y CTA | 20 | 1 · deficiente | El hero de la home es una foto lavada de un equipo dental sin titular, subtítulo ni botón. 'Reserve su cita' es un botón de contorno negro pequeño en la navegación; debajo compiten 'Leer más', 'Contacta con nosotros' y el formulario lateral con el mismo peso. |
| Tipografía y legibilidad | 15 | 1 · deficiente | Cuerpo gris claro, fino y de ~13–14px. Casi todos los titulares, menús, tarjetas y botones en MAYÚSCULAS. |
| Contraste (medido) | 15 | 0 · ausente o roto | Medido en 4 pares de color reales del CSS; el peor es 2.44:1 en los botones turquesa. |
| Adaptación a móvil | 15 | — no evaluable | Todas las capturas son de escritorio. |
| Confianza y prueba social | 10 | 2 · correcto | Equipo con nombre y foto, 18 aseguradoras, 3 testimonios y cifras. Pero las cifras se contradicen y la nota 4.8 de Google no aparece. |
| Consistencia visual | 10 | 1 · deficiente | Textos en inglés mezclados (OPENING HOURS, READ MORE, Comments Off), tres estilos de botón y el modal de cita duplicado. |
| Claridad de la oferta | 10 | 2 · correcto | 11 tratamientos con descripción y precios reales en Promociones, pero la home no dice qué ni dónde en el primer pantallazo. |
| Estética y actualidad | 5 | 0 · ausente o roto | Mapa de Google roto ('For development purposes only'), promociones de marzo de 2021 y modal duplicado. |

### Contraste medido

| Dónde | Texto / fondo | Ratio | AA |
|---|---|---|---|
| Cuerpo de texto (regla `body` del tema) | #828282 / #ffffff | 3.84:1 | ❌ |
| Botones turquesa (RESERVE SU CITA, ENVIAR, LEER MÁS) | #ffffff / #1fb8b8 | 2.44:1 | ❌ |
| Enlaces y cargos en turquesa | #1fb8b8 / #ffffff | 2.44:1 | ❌ |
| Titulares | #2f2f2f / #ffffff | 13.39:1 | ✅ |

### Hallazgos

- **P0** · Mapa de Google roto con 'For development purposes only' en contacto y en el pie de la home.
- **P0** · Promociones fechadas el 5 de marzo de 2021: el sitio parece sin actualizar.
- **P0** · Contraste 3.84:1 en el cuerpo de texto: no cumple AA.
- **P0** · Contraste 2.44:1 en los botones turquesa con texto blanco: no cumple AA.
- **P0** · Contraste 2.44:1 en enlaces y cargos en turquesa sobre blanco: no cumple AA.
- **P1** · Hero sin titular ni CTA.
- **P1** · 'Reserve su cita' es un botón de contorno pequeño; WhatsApp solo aparece como botón flotante.
- **P1** · El modal 'Reserve su cita' se abre duplicado.
- **P1** · Textos en inglés mezclados con el español.
- **P1** · Mayúsculas por todas partes y cuerpo gris fino de ~13–14px.
- **P2** · Cifras contradictorias (16/26/"más de 20" años; "60 reviews" frente a 182 en Google).
- **P2** · Teléfono distinto en el bloque del mapa (226-3493 frente a 226-3494).
- **P2** · Precios y seguros repartidos en páginas secundarias.

No se puede juzgar con capturas: velocidad de carga, SEO, uso con teclado y si los formularios envían. Pendiente de medir en vivo; el sitio carga 16 hojas de estilo, Revolution Slider y restos de WooCommerce sin tienda, así que la velocidad es sospechosa ⚠️.

## 2. Público

- **Quién compra:** adultos de Santiago y alrededores (25–60) que buscan una clínica de confianza para ellos y su familia, y pacientes con seguro ARS que quieren saber qué les cubre ⚠️ (por las 18 ARS y el énfasis en "odontología familiar").
- **En qué momento llega:** 1) un dolor o una muela rota (urgencia); 2) una decisión estética que lleva tiempo pensando (blanqueamiento, ortodoncia, carillas); 3) un plan grande y caro (implantes, prótesis) en el que compara precios ⚠️.
- **Qué teme:** el precio sorpresa, el dolor y que el seguro no cubra. Las propias FAQ del sitio giran en torno al precio y al seguro (`escritorio-promociones.png`) ✅.
- **Qué valora:** el trato cálido y especialistas con experiencia. Es lo que repiten los 3 testimonios del sitio y la descripción del directorio ⚠️. No hay acceso a los textos de las 182 reseñas de Google: ❓ leerlas antes de escribir los testimonios.

## 3. Problema que resuelve el sitio

Dentisalud tiene lo difícil: 4.8 ★ con 182 reseñas, siete especialistas, 18 seguros y precios competitivos. Su sitio lo esconde: el primer pantallazo no dice nada, el mapa está roto y las promociones de 2021 hacen pensar que la clínica no se ocupa de él. Un paciente que compara clínicas en el móvil no llega a ver los precios ni los seguros, y no tiene un botón claro para escribir por WhatsApp.

## 4. Propuesta de valor

*Para familias y pacientes de Santiago que quieren resolver su salud dental sin sorpresas, Dentisalud reúne siete especialistas, acepta 18 seguros y publica sus precios, a diferencia de las clínicas donde hay que llamar para saber cuánto cuesta.*

## 5. Competidores locales

Datos de directorios (WhatClinic, Bookimed); no se revisaron sus sitios a fondo ⚠️.

| Competidor | Qué hace bien | Qué hace mal | Oportunidad para nosotros |
|---|---|---|---|
| The Dental Lab (La Moraleja) | Aparece destacada en los directorios, con precio de consulta publicado | Valoración en WhatClinic con pocos votos (8.5/10, 31) | Dentisalud tiene más reseñas (182): mostrarlas en el hero |
| Dental Place | Multiespecialidad, 11 doctores, fundada en 2010; se vende con su equipo | Se apoya en plataformas de turismo médico ⚠️ | Hablarle al paciente local con seguro ARS, no al turista |
| Dentística (calle Ponce) | Se vende con su infraestructura (7 unidades) | Sin precios visibles ⚠️ | Precios orientativos publicados como diferencial |
| Centro Dental Especializado | Dos sucursales y horario de sábado | Mensaje genérico de implantes y coronas ⚠️ | Dentisalud también abre los sábados: decirlo arriba |

## 6. Secciones recomendadas (en orden)

1. **Navbar + hero** (variante split: texto a la izquierda, foto real de las doctoras a la derecha). Titular, subtítulo con zona y seguros, CTA WhatsApp y llamada, y chips de prueba: 4.8 ★ Google · 18 seguros ARS · Sábados abierto. *Responde a: hero sin titular ni CTA (P1), CTA débil (P1), contraste de botones (P0).*
2. **Prueba social** en barra: nota de Google y n.º de reseñas, años de experiencia [validar] y pacientes atendidos [validar]. *Responde a: cifras contradictorias (P2), 4.8 no visible.*
3. **Tratamientos** agrupados por necesidad (Estética · Ortodoncia · Implantes y prótesis · Familia y niños · Dolor y urgencias), con filtro. *Responde a: oferta poco clara en la home.*
4. **Precios orientativos** de los tratamientos más buscados, con nota "con y sin seguro" y fecha de vigencia. *Responde a: precios escondidos (P2) y promociones de 2021 (P0).*
5. **Cómo funciona**: 3 pasos (escríbenos → evaluación → plan con su seguro).
6. **Equipo**: las 7 doctoras con especialidad, en tarjetas sin mayúsculas sostenidas. *Responde a: legibilidad (P1).*
7. **Testimonios**: 3 reseñas de Google adaptadas.
8. **Seguros aceptados**: lista de las 18 ARS en texto (logos solo con permiso).
9. **FAQ**: precio, seguro, ortodoncia por cuotas, niños, horario.
10. **CTA final + contacto**: WhatsApp, teléfono, horario en español y enlace a Google Maps (imagen estática + botón "Cómo llegar"; sin mapa incrustado). *Responde a: mapa roto (P0), textos en inglés (P1), teléfono contradictorio (P2).*
11. **Footer** con año actual.

Transversal: paleta con contraste AA (turquesa oscurecido para botones y texto), cuerpo ≥ 16px en gris oscuro, un solo estilo de botón primario y otro secundario, todo en español. *Responde a: P0 de contraste, consistencia (P1).*

## 7. Tono de voz

- **Cercano:** sí: "Escríbanos y le respondemos hoy mismo". No: "Sea tan amable de completar con sus datos personales".
- **Claro:** sí: "Implante desde RD$25,000 con seguro". No: "Una solución moderna para reponer las piezas dentales".
- **Seguro, sin presumir:** sí: "Siete especialistas en una misma clínica". No: "Los mejores profesionales de la odontología del país".

Tratamiento de **usted**, como hace hoy la clínica y es habitual en salud en República Dominicana.

## 8. Borrador de textos

### Hero
- **Titular:** Su dentista de confianza en Santiago, para toda la familia
- **Subtítulo:** Siete especialistas en Calle Sánchez, aceptamos 18 seguros ARS y atendemos también los sábados.
- **CTA:** Escríbanos por WhatsApp · **CTA secundario:** Llamar al (809) 226-3494
- **Chips:** 4.8 ★ en Google (182 reseñas) · 18 seguros ARS · Sábados de 8:00 a 12:00

### Prueba social
- `[+X años]` cuidando sonrisas en Santiago · `[N.º]` pacientes atendidos · 4.8 ★ en Google

### Tratamientos
- **Título:** Todo lo que su sonrisa necesita, en un solo lugar
- **Estética:** Blanqueamiento en una sola sesión, carillas y diseño de sonrisa.
- **Ortodoncia:** Brackets metálicos, cerámicos o alineadores, con pagos mensuales.
- **Implantes y prótesis:** Vuelva a comer y sonreír con dientes fijos.
- **Familia y niños:** Revisiones, limpiezas y odontopediatría para los más pequeños.
- **Dolor y urgencias:** Endodoncia y extracciones cuando más lo necesita.

### Precios orientativos
- **Título:** Precios claros, sin sorpresas
- Implante dental: desde RD$25,000 con seguro · RD$30,000 sin seguro `[validar vigencia]`
- Blanqueamiento en consultorio: RD$12,000, una sesión `[validar]`
- Ortodoncia: consulta RD$1,500 · cuota mensual desde RD$2,500 `[validar]`
- Nota: "Precios de referencia. El costo final se define en su evaluación."

### Cómo funciona
1. **Escríbanos:** cuéntenos qué le pasa por WhatsApp o por teléfono.
2. **Le evaluamos:** revisión y radiografía panorámica en la misma clínica.
3. **Su plan:** precio cerrado y lo que cubre su seguro, antes de empezar.

### Equipo
- **Título:** Siete especialistas, una misma clínica
- **Subtítulo:** Encabezadas por la Dra. Dinarda Vargas, odontóloga desde 1994.

### Testimonios
- 3 reseñas de Google resumidas, con nombre abreviado: `[reseña pública de Google adaptada, validar con el cliente]`

### FAQ
- **¿Mi seguro cubre el tratamiento?** Trabajamos con 18 ARS. La cobertura depende de su plan y del tratamiento: las revisiones y limpiezas suelen estar cubiertas y los tratamientos estéticos, como el blanqueamiento, no. Envíenos su carnet por WhatsApp y le decimos qué le cubre antes de la cita.
- **¿Cuánto cuesta un implante?** Desde RD$25,000 con seguro y RD$30,000 sin seguro `[validar]`. Primero hacemos una evaluación y una tomografía para saber si su hueso permite colocarlo; si hace falta regenerarlo, se lo decimos antes de empezar.
- **¿Puedo pagar la ortodoncia por meses?** Sí. Tras la consulta y la colocación de los brackets, se paga una cuota en cada cita mensual de control `[validar montos]`.
- **¿Atienden a niños?** Sí, tenemos odontopediatría. La primera visita es una revisión tranquila para que el niño se familiarice con la consulta.
- **¿Abren los sábados?** Sí, de 8:00 a 12:00. De lunes a viernes, de 8:00 a 18:00.

### CTA final
- **Titular:** ¿Le duele algo o quiere mejorar su sonrisa?
- **Texto:** Escríbanos hoy y le damos cita esta misma semana `[validar si es realista]`.
- **CTA:** Escríbanos por WhatsApp

## 9. Imágenes necesarias

| Uso | Descripción | Origen sugerido |
|---|---|---|
| Hero | Las doctoras Vargas y Rodríguez, de cuerpo medio, con fondo claro | Foto del cliente (ya existe en el sitio actual) ❓ permiso |
| Equipo | 7 retratos con el mismo encuadre | Foto del cliente ❓ permiso y versiones en alta |
| Tratamientos | Una imagen por grupo (sonrisa, brackets, implante, niño en revisión, consulta) | Fotos propias del sitio si hay permiso; si no, Unsplash/Pexels |
| Clínica | Recepción y consultorio | Foto del cliente (la recepción aparece en el vídeo de sobre-nosotros) |
| Contacto | Mapa estático de Calle Sánchez 78 | Captura propia del mapa con enlace a Google Maps |
| Logo | Logo en vector (SVG o PDF) | ❓ pedir al cliente |

## 10. Preguntas para validar con el cliente

1. ¿Qué teléfono es el correcto, (809) 226-3494 o 226-3493? ¿El WhatsApp (849) 220-6500 sigue activo y lo atiende recepción?
2. ¿En qué año se fundó la clínica? El sitio dice 16, 26 y "más de 20" años.
3. ¿Cuántos pacientes han atendido y cuántos especialistas hay hoy en el equipo?
4. ¿Los precios de 2021 (implante, blanqueamiento, ortodoncia) siguen vigentes? ¿Qué precios quieren publicar?
5. ¿La lista de 18 ARS está al día? ¿Podemos usar sus logos?
6. ¿Nos autorizan a usar las fotos del equipo y de la clínica? ¿Tienen versiones en alta resolución y el logo en vector?
7. ¿Quieren conservar el turquesa y el logo actual, o están abiertos a refrescar la marca?
8. ¿Siguen ofreciendo neuromasticación y cosmética facial (botox, ácido hialurónico)?
9. ¿Cómo prefieren recibir las citas: WhatsApp, llamada o formulario por correo?
10. ¿Qué reseñas de Google les gustaría destacar?

## Fuentes

- https://dentisalud.com.do/: servicios, equipo, precios de 2021, horario, teléfonos, redes, WhatsApp, colores y fuentes del CSS, © 2021.
- Capturas `capturas/*.png` (entregadas por el equipo, 2026-12-06): todo lo citado en *Diagnóstico*.
- https://dominicandentalguide.com/es/clinic/dentisalud/: 4.8 ★ con 182 reseñas en Google (registrada en julio 2026), horario y dirección con código postal.
- https://dentalhealth.com.do/dra-dinarda-vargas/: trayectoria de la Dra. Vargas (autopublicado, no verificado).
- https://www.whatclinic.com/dentists/dominican-republic/santiago y https://us-uk.bookimed.com/clinic/dental-place/: competidores.
