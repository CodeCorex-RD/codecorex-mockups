// Galería de mockups: lee mockups.json y renderiza tarjetas agrupadas.
// Sin dependencias. El estado de los filtros vive en la URL (?socio=…&agrupar=…)
// y la comparación abierta en el hash (#comparar=<empresa>) para poder compartir enlaces.
;(() => {
  'use strict'

  const COLORES_SOCIO = ['#2f5bea', '#0e7c86', '#8b3fd9', '#a86b00', '#c0365a', '#3d7a1f']
  const ESTADOS = { listo: 'Listo', 'en progreso': 'En progreso' }
  const ANCHO_PREVIA = 1280 // ancho de escritorio con el que se renderiza cada miniatura

  const $ = (sel, raiz = document) => raiz.querySelector(sel)
  const form = $('#filtros')
  const galeria = $('#galeria')
  const resumen = $('#resumen')
  const dialogo = $('#comparar')

  let mockups = []
  const colorSocio = new Map()

  /** "socio-1" → "Socio 1", "empresa-a" → "Empresa A" */
  function nombre(slug) {
    return slug
      .split('-')
      .map((p, i) => (i === 0 || p.length === 1 ? p[0].toUpperCase() + p.slice(1) : p))
      .join(' ')
  }

  const ordenar = (a, b) => a.localeCompare(b, 'es', { numeric: true })
  const unicos = (clave) => [...new Set(mockups.map((m) => m[clave]))].sort(ordenar)
  const versionesDe = (empresa) => mockups.filter((m) => m.empresa === empresa)

  // ── Miniaturas escaladas ────────────────────────────────────────────────
  const escalador = new ResizeObserver((entradas) => {
    for (const { target, contentRect } of entradas) {
      target.style.setProperty('--escala', String(contentRect.width / ANCHO_PREVIA))
    }
  })

  // ── Filtros ↔ URL ───────────────────────────────────────────────────────
  function leerFiltros() {
    const d = new FormData(form)
    return {
      agrupar: d.get('agrupar') === 'empresa' ? 'empresa' : 'socio',
      socio: String(d.get('socio') ?? ''),
      empresa: String(d.get('empresa') ?? ''),
      estado: String(d.get('estado') ?? ''),
      q: String(d.get('q') ?? '').trim(),
    }
  }

  function aplicarURL() {
    const p = new URLSearchParams(location.search)
    form.elements.agrupar.value = p.get('agrupar') === 'empresa' ? 'empresa' : 'socio'
    for (const campo of ['socio', 'empresa', 'estado', 'q']) {
      const valor = p.get(campo) ?? ''
      const el = form.elements[campo]
      // Ignora valores que ya no existen en el manifiesto.
      if (el.tagName === 'SELECT' && ![...el.options].some((o) => o.value === valor)) continue
      el.value = valor
    }
  }

  function guardarURL(filtros) {
    const p = new URLSearchParams()
    for (const [k, v] of Object.entries(filtros)) {
      if (v && !(k === 'agrupar' && v === 'socio')) p.set(k, v)
    }
    const query = p.toString()
    history.replaceState(null, '', `${location.pathname}${query ? `?${query}` : ''}${location.hash}`)
  }

  function filtrar({ socio, empresa, estado, q }) {
    const texto = q.toLocaleLowerCase('es')
    return mockups.filter(
      (m) =>
        (!socio || m.socio === socio) &&
        (!empresa || m.empresa === empresa) &&
        (!estado || m.estado === estado) &&
        (!texto || [m.titulo, m.rubro, m.empresa, m.socio, nombre(m.empresa), nombreSocio(m.socio)].join(' ').toLocaleLowerCase('es').includes(texto)),
    )
  }

  // ── Render ──────────────────────────────────────────────────────────────
  // Nombres reales desde equipo.json (opcional: si no está, se usa el slug).
  const nombresSocio = new Map()
  const nombreSocio = (slug) => nombresSocio.get(slug) ?? nombre(slug)

  function pintarSocio(el, socio) {
    el.textContent = nombreSocio(socio)
    el.style.setProperty('--color-socio', colorSocio.get(socio))
  }

  function pintarEstado(el, estado) {
    el.textContent = ESTADOS[estado] ?? estado
    el.dataset.estado = estado
  }

  function tarjeta(m, agrupar) {
    const li = $('#tpl-tarjeta').content.firstElementChild.cloneNode(true)
    li.style.setProperty('--color-socio', colorSocio.get(m.socio))

    const iframe = $('iframe', li)
    iframe.src = m.ruta
    iframe.title = `Vista previa de ${m.titulo}`
    escalador.observe($('.vista', li))

    pintarSocio($('.socio', li), m.socio)
    pintarEstado($('.estado', li), m.estado)

    const enlace = $('.tarjeta-titulo a', li)
    enlace.href = m.ruta
    enlace.textContent = m.titulo
    $('.tarjeta-rubro', li).textContent =
      agrupar === 'socio' ? `${nombre(m.empresa)}, ${m.rubro.toLocaleLowerCase('es')}` : m.rubro

    // En la vista por socio, la tarjeta ofrece comparar con las demás versiones.
    const total = versionesDe(m.empresa).length
    const comparar = $('.tarjeta-comparar', li)
    if (agrupar === 'socio' && total > 1) {
      comparar.hidden = false
      comparar.textContent = `Comparar las ${total} versiones de ${nombre(m.empresa)}`
      comparar.addEventListener('click', () => abrirComparacion(m.empresa))
    }
    return li
  }

  function grupoHTML(clave, items, agrupar) {
    const sec = $('#tpl-grupo').content.firstElementChild.cloneNode(true)
    const titulo = $('.grupo-titulo', sec)
    const detalle = $('.grupo-detalle', sec)
    const n = items.length

    if (agrupar === 'socio') {
      pintarSocio(titulo, clave)
      titulo.classList.add('socio', 'socio-grande')
      detalle.textContent = `${n} ${n === 1 ? 'mockup' : 'mockups'}`
    } else {
      titulo.textContent = nombre(clave)
      const total = versionesDe(clave).length
      detalle.textContent = `${items[0].rubro}, ${total} ${total === 1 ? 'versión' : 'versiones'}`
      if (total > 1) {
        const boton = $('.boton-comparar', sec)
        boton.hidden = false
        boton.textContent = `Comparar ${total} versiones`
        boton.addEventListener('click', () => abrirComparacion(clave))
      }
    }

    const lista = $('.tarjetas', sec)
    for (const m of items) lista.append(tarjeta(m, agrupar))
    return sec
  }

  function render() {
    const filtros = leerFiltros()
    guardarURL(filtros)
    const visibles = filtrar(filtros)

    escalador.disconnect()
    galeria.replaceChildren()

    const listos = visibles.filter((m) => m.estado === 'listo').length
    const textoListos = `${listos} ${listos === 1 ? 'listo' : 'listos'}`
    resumen.textContent =
      visibles.length === mockups.length
        ? `${mockups.length} ${mockups.length === 1 ? 'mockup' : 'mockups'}, ${textoListos}`
        : `${visibles.length} de ${mockups.length} mockups, ${textoListos}`

    if (!visibles.length) {
      galeria.append(vacio())
      return
    }

    const grupos = new Map()
    for (const m of [...visibles].sort((a, b) => ordenar(a.socio, b.socio) || ordenar(a.empresa, b.empresa))) {
      const clave = m[filtros.agrupar]
      if (!grupos.has(clave)) grupos.set(clave, [])
      grupos.get(clave).push(m)
    }
    for (const clave of [...grupos.keys()].sort(ordenar)) {
      galeria.append(grupoHTML(clave, grupos.get(clave), filtros.agrupar))
    }
  }

  function vacio() {
    const div = document.createElement('div')
    div.className = 'aviso'
    const p = document.createElement('p')
    p.textContent = mockups.length
      ? 'Ningún mockup coincide con estos filtros.'
      : 'Todavía no hay mockups. Crea el primero con "npm run nuevo" (los pasos están en el README).'
    div.append(p)
    if (mockups.length) {
      const b = document.createElement('button')
      b.type = 'button'
      b.className = 'boton'
      b.textContent = 'Limpiar filtros'
      b.addEventListener('click', () => form.reset())
      div.append(b)
    }
    return div
  }

  // ── Comparación lado a lado ─────────────────────────────────────────────
  function abrirComparacion(empresa, { desdeHash = false } = {}) {
    const versiones = versionesDe(empresa).sort((a, b) => ordenar(a.socio, b.socio))
    if (!versiones.length) return

    $('#comparar-titulo').textContent = nombre(empresa)
    $('#comparar-detalle').textContent = `${versiones[0].rubro}, ${versiones.length} ${
      versiones.length === 1 ? 'versión' : 'versiones'
    }`

    const columnas = $('#comparar-columnas')
    columnas.replaceChildren(
      ...versiones.map((m) => {
        const col = $('#tpl-columna').content.firstElementChild.cloneNode(true)
        col.style.setProperty('--color-socio', colorSocio.get(m.socio))
        pintarSocio($('.socio', col), m.socio)
        pintarEstado($('.estado', col), m.estado)
        $('.columna-abrir', col).href = m.ruta
        const iframe = $('iframe', col)
        iframe.src = m.ruta
        iframe.title = `${m.titulo} (${nombreSocio(m.socio)})`
        return col
      }),
    )
    columnas.style.setProperty('--columnas', String(versiones.length))

    if (!desdeHash) history.replaceState(null, '', `${location.pathname}${location.search}#comparar=${empresa}`)
    if (!dialogo.open) dialogo.showModal()
  }

  function cerrarComparacion() {
    if (dialogo.open) dialogo.close()
  }

  dialogo.addEventListener('close', () => {
    $('#comparar-columnas').replaceChildren() // descarga los iframes
    if (location.hash.startsWith('#comparar=')) {
      history.replaceState(null, '', `${location.pathname}${location.search}`)
    }
  })
  $('#comparar-cerrar').addEventListener('click', cerrarComparacion)
  dialogo.addEventListener('click', (e) => {
    if (e.target === dialogo) cerrarComparacion() // clic fuera del contenido
  })
  $('#comparar-vista').addEventListener('change', (e) => {
    dialogo.dataset.vista = e.target.value
  })

  function aplicarHash() {
    const m = location.hash.match(/^#comparar=([a-z0-9-]+)$/)
    if (m) abrirComparacion(m[1], { desdeHash: true })
    else cerrarComparacion()
  }
  window.addEventListener('hashchange', aplicarHash)

  // ── Inicio ──────────────────────────────────────────────────────────────
  function llenarSelect(nombreCampo, valores, etiqueta = nombre) {
    const select = form.elements[nombreCampo]
    for (const v of valores) select.add(new Option(etiqueta(v), v))
  }

  async function leerEquipo() {
    try {
      const res = await fetch('equipo.json', { cache: 'no-store' })
      if (!res.ok) return []
      const equipo = await res.json()
      return Array.isArray(equipo) ? equipo.filter((m) => m && typeof m.socio === 'string') : []
    } catch {
      return []
    }
  }

  // Cada render recrea las miniaturas (iframes), así que la búsqueda por texto espera a que dejes de escribir.
  let espera
  form.addEventListener('input', (e) => {
    clearTimeout(espera)
    if (e.target.name === 'q') espera = setTimeout(render, 250)
    else render()
  })
  form.addEventListener('submit', (e) => e.preventDefault())
  form.addEventListener('reset', () => setTimeout(render)) // tras restablecer los valores

  async function iniciar() {
    try {
      const res = await fetch('mockups.json', { cache: 'no-store' })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const datos = await res.json()
      if (!Array.isArray(datos)) throw new Error('el archivo no es un array')
      mockups = datos
    } catch (error) {
      resumen.textContent = ''
      galeria.innerHTML = ''
      const div = document.createElement('div')
      div.className = 'aviso aviso-error'
      div.innerHTML =
        '<p><strong>No se pudo leer mockups.json.</strong></p>' +
        '<p>Abre la galería desde un servidor, no como archivo: <code>npm run build</code> y luego <code>npm run ver</code>.</p>'
      const detalle = document.createElement('p')
      detalle.className = 'aviso-detalle'
      detalle.textContent = `Detalle: ${error.message}`
      div.append(detalle)
      galeria.append(div)
      return
    }

    const equipo = await leerEquipo()
    for (const m of equipo) if (typeof m.nombre === 'string' && m.nombre.trim()) nombresSocio.set(m.socio, m.nombre)
    // Mismo orden de colores que el panel: todos los socios del equipo (y los del manifiesto), alfabético.
    const todos = [...new Set([...equipo.map((m) => m.socio), ...unicos('socio')])].sort(ordenar)
    todos.forEach((s, i) => colorSocio.set(s, COLORES_SOCIO[i % COLORES_SOCIO.length]))
    llenarSelect('socio', unicos('socio'), nombreSocio)
    llenarSelect('empresa', unicos('empresa'))
    aplicarURL()
    render()
    aplicarHash()
  }

  iniciar()
})()
