import { NavLink, Route, Routes } from 'react-router'

// Ejemplo de dos rutas para mostrar el HashRouter. Reemplázalas por las páginas del mockup.
function Inicio() {
  return (
    <>
      <h1>{"Consultorio Dental Dra. Luisa B. Padilla: clínica dental en Santo Domingo"}</h1>
      <p>Mockup de {"clínica dental"}. Reemplaza este contenido por tu propuesta.</p>
    </>
  )
}

function Contacto() {
  return (
    <>
      <h1>Contacto</h1>
      <p>Página de ejemplo. No hay backend: los formularios solo deben simular la respuesta.</p>
    </>
  )
}

export function App() {
  return (
    <>
      <nav aria-label="Principal">
        <NavLink to="/" end>
          Inicio
        </NavLink>
        <NavLink to="/contacto">Contacto</NavLink>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="*" element={<Inicio />} />
        </Routes>
      </main>
    </>
  )
}
