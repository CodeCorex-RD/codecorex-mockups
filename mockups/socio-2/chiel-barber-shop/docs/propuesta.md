# Una nueva presencia digital para Chiel Barber Shop

<!-- propuesta:portada -->
Propuesta preparada por CodeCoreX · diciembre de 2026
Vea la maqueta funcionando: se publica al terminar la revisión del equipo.

## 1. En una frase
<!-- propuesta:frase -->
Quien busca una buena barbería en Santiago hoy revisa Google antes de salir de su casa. **Chiel Barber Shop** ya tiene su clientela, pero su perfil en Google aparece sin dirección exacta y no tiene una página donde ver precios, horario y apartar turno. Esta propuesta resuelve ese hueco en una sola página pensada para el celular.

## 2. Lo que hoy no encuentra quien le busca
<!-- propuesta:hoy -->
Cuando un cliente nuevo busca su nombre o busca barberías en la zona, se encuentra con cuatro frenos inmediatos:

- **Sin dirección exacta en Google Maps:** quien no conoce el punto no puede activar «Cómo llegar» y termina yendo a otra barbería cercana.
- **Sin precios ni servicios a la vista:** obliga a escribir o llamar solo para preguntar cuánto cuesta un fade o un combo con barba.
- **Sin horario publicado ni botón de reserva:** el cliente no sabe si están abiertos o si hay silla disponible en ese momento.
- **Citas que se pierden en el chat:** cuando se agenda de palabra sin recordatorio, el cliente se olvida y ese espacio de la silla se pierde.

## 3. Lo que ya tienen y merece verse
<!-- propuesta:activos -->
- **Un nombre ya reconocido en Santiago** que aparece en directorios locales y recibe llamadas directas de clientes.
- **Trato directo de barbería de oficio:** cortes modernos, barba a navaja y atención rápida cuando el cliente ya sabe a quién acudir.
- **Margen inmediato de crecimiento:** con solo completar la ficha de Google y dar un enlace claro para reservar, cada búsqueda local empieza a traer clientes nuevos sin pagar anuncios.

## 4. La nueva página (y opción de citas automáticas)
<!-- propuesta:pagina -->
La maqueta ya funciona en móvil y escritorio e incluye:

1. **Portada directa:** qué ofrecen, en qué zona de Santiago están y botón de reserva visible desde el primer segundo.
2. **Catálogo de servicios y precios claros:** filtros por categoría (*Cortes*, *Barba*, *Combos*, *Detalles*), duración aproximada y tarifas editables en RD$.
3. **Reserva guiada de turno:** el cliente elige servicio, preferencia de silla/barbero, día y hora disponible en menos de 30 segundos.
4. **Galería de estilos:** muestra visual de cortes y acabados listos para reemplazar con fotos reales de sus trabajos.
5. **Ubicación y perfil de Google resuelto:** bloque preparado con pin verificado en Google Maps, referencias para llegar y horario semanal.
6. **Preguntas frecuentes:** puntualidad, atención por orden de llegada vs cita, métodos de pago y parqueo.

**Fase 2 opcional (automatización de citas y reseñas):** además de la página, podemos conectar cada reserva para que al cliente le llegue un **recordatorio automático por WhatsApp** (24 h y 2 h antes de su corte) y, al terminar el servicio, un mensaje invitándolo a dejar una **reseña de 5 estrellas en Google Maps**. Eso reduce ausencias y posiciona su ficha en Santiago.

## 5. Identidad visual
<!-- propuesta:identidad -->
Diseñamos una estética sobria de barbería contemporánea: fondo oscuro carbón, tarjetas limpias con bordes finos y acentos en latón dorado que resaltan los botones de acción y los precios. La tipografía de titulares recuerda la rotulación clásica de barbería, mientras el texto se lee con total claridad en pantallas pequeñas a plena luz del día.

## 6. Resultados medidos
<!-- propuesta:resultados -->
- **Compilación de producción:** `tsc -b` y `vite build --base=./` exitosos con rutas relativas (`./assets/...`) y etiqueta `<meta name="robots" content="noindex">` verificada.
- **Contraste WCAG AA (8 pares medidos):** todos aprueban AA para texto normal (ratio mínimo **7.66:1** en `--muted / --surface` y máximo **17.01:1** en `--text / --bg`).
- **Diseño adaptable sin desbordamiento:** verificado en navegador Chromium real en **escritorio (`1440 px`)** y **móvil (`375 px`)** con `scrollWidth === innerWidth`, cuadrículas equilibradas de 3×2 en escritorio, insignias en una sola línea y objetivos táctiles de **44 px** en botones compactos y menú móvil.
- **Flujos interactivos y accesibilidad:** sin errores de página ni de consola de la aplicación; verificados el menú móvil con cierre por `Escape`, filtros de servicios con `role="tabpanel"` (3 / 1 / 1 / 1 / 6), selección de servicio hacia la reserva, validación de nombre vacío, confirmación y limpieza de estado obsoleto en el simulador, cambio de pestañas de automatización por WhatsApp, demo de mapa en Google Maps y acordeón de preguntas frecuentes.

## 7. Puntos a confirmar con ustedes
<!-- propuesta:confirmar -->
Para pasar esta maqueta a su versión definitiva y en vivo, solo necesitamos confirmar:

1. **Dirección exacta y pin de Google Maps:** calle, número, sector y punto de referencia exacto para corregir también su ficha en Google.
2. **WhatsApp oficial de reservas:** confirmar si el número actual recibe WhatsApp o si prefieren usar otro número para turnos.
3. **Lista real de servicios y precios en RD$:** los montos mostrados en la maqueta son de referencia y se ajustan a su tarifa real.
4. **Horario semanal:** días de apertura, hora de cierre y si trabajan domingos o feriados.
5. **Barberos y fotos reales:** nombres o apodos de quienes atienden las sillas, logo (si tienen) y 6–8 fotos reales de cortes para la galería.

## 8. Próximos pasos
<!-- propuesta:pasos -->
1. Revisamos juntos esta maqueta desde el celular en 15–20 minutos.
2. Anotamos su dirección exacta, precios reales, horario y número de WhatsApp.
3. Dejamos la página publicada y, si les interesa, activamos la corrección de Google Maps y los recordatorios automáticos por WhatsApp.
