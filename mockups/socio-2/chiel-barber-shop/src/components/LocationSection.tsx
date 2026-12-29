import { useState } from 'react'
import { SCHEDULE_HOURS } from '../data/barbershop.ts'

export function LocationSection() {
  const [mapNoticeOpen, setMapNoticeOpen] = useState(false)

  return (
    <section id="ubicacion" className="section">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Ubicación y ficha en Google</p>
          <h2 className="section-title">Que te encuentren a la primera en Google Maps</h2>
          <p className="section-subtitle">
            Hoy el perfil de Chiel Barber Shop aparece sin dirección exacta en Google. Aquí queda listo el bloque de
            ubicación y horario para que ningún cliente se pierda.
          </p>
        </div>

        <div className="location-grid">
          <div className="map-mock">
            <div className="map-canvas">
              <div className="pin-card">
                <strong>Pin verificado de Google Maps</strong>
                <span>Zona céntrica · Santiago de los Caballeros (calle y número por confirmar con el local)</span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setMapNoticeOpen((prev) => !prev)}
                >
                  Cómo llegar en Google Maps
                </button>
                <span style={{ fontSize: 13, color: 'var(--muted)' }}>
                  Se enlaza a tu pin verificado de Google Maps
                </span>
              </div>
            </div>

            {mapNoticeOpen && (
              <div className="sim-notice" role="status">
                <strong>Demo de enlace al mapa:</strong> al activar la página final, este botón abre la ruta directa en
                Google Maps hacia la dirección exacta verificada de Chiel Barber Shop.
              </div>
            )}
          </div>

          <div className="panel-card">
            <h3 style={{ marginTop: 0, marginBottom: 12, fontSize: 20 }}>Horario y contacto</h3>
            <table className="schedule-table">
              <tbody>
                {SCHEDULE_HOURS.map((row) => (
                  <tr key={row.day}>
                    <th scope="row">{row.day}</th>
                    <td>{row.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p style={{ margin: '16px 0 0', fontSize: 14, color: 'var(--muted)' }}>
              <strong style={{ color: 'var(--text)' }}>WhatsApp / Teléfono de reservas:</strong> se configura el número
              oficial del negocio en todos los botones al publicar.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
