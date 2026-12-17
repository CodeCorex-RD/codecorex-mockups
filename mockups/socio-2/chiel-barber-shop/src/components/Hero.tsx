interface HeroProps {
  onSelectQuickSlot: (slot: string) => void
  onNavigate: (sectionId: string) => void
}

const QUICK_SLOTS = [
  { time: '11:00 a. m.', note: 'Silla disponible' },
  { time: '2:30 p. m.', note: 'Turno rápido' },
  { time: '4:00 p. m.', note: 'Hora popular' },
  { time: '5:30 p. m.', note: 'Después del trabajo' },
]

export function Hero({ onSelectQuickSlot, onNavigate }: HeroProps) {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">Barbería en Santiago de los Caballeros</p>
          <h1 className="hero-title">
            Tu corte limpio y <span>tu turno apartado</span> sin perder la tarde.
          </h1>
          <p className="hero-lead">
            En Chiel Barber Shop ves los servicios, los precios claros en RD$ y apartas tu silla en segundos desde el
            celular. Sin filas interminables ni mensajes sin respuesta.
          </p>

          <div className="hero-chips">
            <span className="chip">
              <span className="chip-dot chip-dot-live" aria-hidden="true" />
              Cita previa y orden de llegada
            </span>
            <span className="chip">
              <span className="chip-dot" aria-hidden="true" />
              Fade · Barba a navaja · Clásico
            </span>
            <span className="chip">
              <span className="chip-dot" aria-hidden="true" />
              Centro de Santiago
            </span>
          </div>

          <div className="hero-ctas">
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('reservar')}>
              Reservar mi turno
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => onNavigate('servicios')}>
              Ver servicios y precios
            </button>
          </div>
        </div>

        <aside className="hero-card" aria-label="Agenda referencial de hoy">
          <div className="hero-card-head">
            <h2 className="hero-card-title">Próximos turnos hoy</h2>
            <span className="status-pill">Agenda de ejemplo</span>
          </div>

          <div className="quick-slots">
            {QUICK_SLOTS.map((slot) => (
              <button
                key={slot.time}
                type="button"
                className="quick-slot-btn"
                onClick={() => onSelectQuickSlot(slot.time)}
              >
                <strong>{slot.time}</strong>
                <span>{slot.note} →</span>
              </button>
            ))}
          </div>

          <p className="hero-card-note">
            Toca una hora para probar la reserva guiada. El sistema muestra cómo tus clientes apartan turno y reciben
            recordatorio automático por WhatsApp.
          </p>
        </aside>
      </div>
    </section>
  )
}
