import { useEffect, useState } from 'react'
import { BrandMark } from './BrandMark.tsx'

interface NavbarProps {
  onNavigate: (sectionId: string) => void
}

const NAV_LINKS = [
  { id: 'servicios', label: 'Servicios' },
  { id: 'reservar', label: 'Reservar' },
  { id: 'estilos', label: 'Estilos' },
  { id: 'ubicacion', label: 'Ubicación' },
  { id: 'preguntas', label: 'Preguntas' },
]

export function Navbar({ onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  function handleSelect(id: string) {
    setMenuOpen(false)
    onNavigate(id)
  }

  return (
    <header className="site-header">
      <div className="container navbar">
        <a
          href="#inicio"
          className="brand-link"
          onClick={(e) => {
            e.preventDefault()
            handleSelect('inicio')
          }}
        >
          <BrandMark />
          <span className="brand-text">
            <span className="brand-name">Chiel Barber Shop</span>
            <span className="brand-city">Santiago · RD</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Navegación principal">
          {NAV_LINKS.map((item) => (
            <button key={item.id} type="button" className="nav-link" onClick={() => handleSelect(item.id)}>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm nav-cta-desktop"
            onClick={() => handleSelect('reservar')}
          >
            Reservar cita
          </button>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path
                  d="M5 5L15 15M15 5L5 15"
                  stroke="#F4F1EA"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 5.5H17M3 10H17M3 14.5H17"
                  stroke="#F4F1EA"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav" className="mobile-menu">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="mobile-nav-link"
              onClick={() => handleSelect(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button type="button" className="btn btn-primary" onClick={() => handleSelect('reservar')}>
            Reservar cita ahora
          </button>
        </div>
      )}
    </header>
  )
}
