import { useState, type FormEvent } from 'react'
import { BARBERS, BOOKING_DAYS, SERVICES, TIME_SLOTS } from '../data/barbershop.ts'

interface BookingSimulatorProps {
  selectedServiceId: string
  onChangeService: (serviceId: string) => void
  selectedSlot: string
  onChangeSlot: (slot: string) => void
}

interface ConfirmedBooking {
  key: string
  clientName: string
  serviceName: string
  priceRd: number
  barberName: string
  dayLabel: string
  slot: string
}

export function BookingSimulator({
  selectedServiceId,
  onChangeService,
  selectedSlot,
  onChangeSlot,
}: BookingSimulatorProps) {
  const [selectedBarberId, setSelectedBarberId] = useState(BARBERS[0].id)
  const [selectedDayId, setSelectedDayId] = useState(BOOKING_DAYS[0].id)
  const [clientName, setClientName] = useState('Carlos Méndez')
  const [errorMsg, setErrorMsg] = useState('')
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null)
  const [waPreviewKey, setWaPreviewKey] = useState<string | null>(null)
  const [automationStage, setAutomationStage] = useState<'reminder' | 'review'>('reminder')

  const activeService = SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0]
  const activeBarber = BARBERS.find((b) => b.id === selectedBarberId) ?? BARBERS[0]
  const activeDay = BOOKING_DAYS.find((d) => d.id === selectedDayId) ?? BOOKING_DAYS[0]

  const selectionKey = `${activeService.id}|${activeBarber.id}|${activeDay.id}|${selectedSlot}|${clientName.trim()}`
  const activeConfirmation = confirmed?.key === selectionKey ? confirmed : null
  const showWaPreview = waPreviewKey === selectionKey

  const previewClientName = activeConfirmation?.clientName || clientName.trim() || 'Carlos'
  const previewServiceName = activeConfirmation?.serviceName || activeService.name
  const previewDayLabel = activeConfirmation?.dayLabel || activeDay.label
  const previewSlot = activeConfirmation?.slot || selectedSlot

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const cleanName = clientName.trim()
    if (!cleanName) {
      setErrorMsg('Escribe un nombre de ejemplo para simular el turno.')
      return
    }
    setErrorMsg('')
    setWaPreviewKey(null)
    setConfirmed({
      key: selectionKey,
      clientName: cleanName,
      serviceName: activeService.name,
      priceRd: activeService.priceRd,
      barberName: activeBarber.name,
      dayLabel: activeDay.label,
      slot: selectedSlot,
    })
  }

  return (
    <section id="reservar" className="section">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Reserva en línea + automatización</p>
          <h2 className="section-title">Aparta tu silla en menos de 30 segundos</h2>
          <p className="section-subtitle">
            Simulador interactivo para mostrarle al dueño cómo reserva un cliente y cómo se evitan citas perdidas con
            recordatorios automáticos.
          </p>
        </div>

        <div className="booking-layout">
          <div className="panel-card">
            <form className="booking-form" onSubmit={handleSubmit} noValidate>
              <div className="field-group">
                <label className="field-label" htmlFor="booking-service">
                  1. Servicio
                </label>
                <select
                  id="booking-service"
                  className="select-control"
                  value={activeService.id}
                  onChange={(e) => {
                    onChangeService(e.target.value)
                  }}
                >
                  {SERVICES.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name} — RD$ {service.priceRd} (~{service.durationMin} min)
                    </option>
                  ))}
                </select>
              </div>

              <div className="field-group">
                <span className="field-label">2. Silla o barbero (referencial)</span>
                <div className="pill-grid">
                  {BARBERS.map((barber) => {
                    const active = barber.id === selectedBarberId
                    return (
                      <button
                        key={barber.id}
                        type="button"
                        aria-pressed={active}
                        className={`choice-pill${active ? ' is-selected' : ''}`}
                        onClick={() => {
                          setSelectedBarberId(barber.id)
                        }}
                      >
                        {barber.name}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="field-group">
                <span className="field-label">3. Día</span>
                <div className="pill-grid">
                  {BOOKING_DAYS.map((day) => {
                    const active = day.id === selectedDayId
                    return (
                      <button
                        key={day.id}
                        type="button"
                        aria-pressed={active}
                        className={`choice-pill${active ? ' is-selected' : ''}`}
                        onClick={() => {
                          setSelectedDayId(day.id)
                        }}
                      >
                        {day.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="field-group">
                <span className="field-label">4. Hora disponible</span>
                <div className="slots-grid">
                  {TIME_SLOTS.map((slot) => {
                    const active = slot === selectedSlot
                    return (
                      <button
                        key={slot}
                        type="button"
                        aria-pressed={active}
                        className={`choice-pill${active ? ' is-selected' : ''}`}
                        onClick={() => {
                          onChangeSlot(slot)
                        }}
                      >
                        {slot}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="booking-client-name">
                  5. Tu nombre (ejemplo de prueba)
                </label>
                <input
                  id="booking-client-name"
                  type="text"
                  className="input-control"
                  value={clientName}
                  placeholder="Ej. Carlos Méndez"
                  onChange={(e) => {
                    const value = e.target.value
                    setClientName(value)
                    if (value.trim()) setErrorMsg('')
                  }}
                />
                {errorMsg && <p className="form-error">{errorMsg}</p>}
              </div>

              <button type="submit" className="btn btn-primary">
                Simular confirmación de turno
              </button>
            </form>

            {activeConfirmation && (
              <div className="confirmation-box" style={{ marginTop: 20 }} role="status" aria-live="polite">
                <h3>Turno simulado confirmado</h3>
                <ul className="summary-list">
                  <li>
                    <span>Cliente</span>
                    <strong>{activeConfirmation.clientName}</strong>
                  </li>
                  <li>
                    <span>Servicio</span>
                    <strong>
                      {activeConfirmation.serviceName} (RD$ {activeConfirmation.priceRd})
                    </strong>
                  </li>
                  <li>
                    <span>Silla</span>
                    <strong>{activeConfirmation.barberName}</strong>
                  </li>
                  <li>
                    <span>Cuándo</span>
                    <strong>
                      {activeConfirmation.dayLabel} · {activeConfirmation.slot}
                    </strong>
                  </li>
                </ul>

                <button
                  type="button"
                  className="btn btn-whatsapp btn-sm"
                  onClick={() => setWaPreviewKey((prev) => (prev === selectionKey ? null : selectionKey))}
                >
                  {showWaPreview ? 'Ocultar mensaje de WhatsApp' : 'Ver mensaje listo para WhatsApp'}
                </button>

                {showWaPreview && (
                  <div className="sim-notice">
                    <strong>Mensaje simulado hacia la barbería (sin envío real en maqueta):</strong>
                    <br />
                    «Hola Chiel Barber Shop, soy {activeConfirmation.clientName}. Aparté{' '}
                    {activeConfirmation.serviceName} para {activeConfirmation.dayLabel.toLowerCase()} a las{' '}
                    {activeConfirmation.slot} ({activeConfirmation.barberName}).»
                  </div>
                )}
              </div>
            )}
          </div>

          <aside className="panel-card whatsapp-preview-card" aria-label="Vista previa de recordatorios automáticos">
            <div className="wa-header">
              <div>
                <p className="eyebrow" style={{ marginBottom: 4 }}>
                  Fase 2 opcional
                </p>
                <h3 style={{ margin: 0, fontSize: 20 }}>Así le llega el recordatorio automático a tu cliente</h3>
              </div>
              <span className="wa-badge">WhatsApp Auto</span>
            </div>

            <p style={{ margin: 0, fontSize: 14, color: 'var(--muted)' }}>
              Además de la página, cada cita puede disparar mensajes automáticos para evitar ausencias y conseguir más
              reseñas en Google Maps.
            </p>

            <div className="pill-grid" role="tablist" aria-label="Etapas del flujo automático">
              <button
                id="tab-wa-reminder"
                type="button"
                role="tab"
                aria-selected={automationStage === 'reminder'}
                aria-controls="wa-automation-panel"
                className={`choice-pill${automationStage === 'reminder' ? ' is-selected' : ''}`}
                onClick={() => setAutomationStage('reminder')}
              >
                1. Recordatorio 24h / 2h antes
              </button>
              <button
                id="tab-wa-review"
                type="button"
                role="tab"
                aria-selected={automationStage === 'review'}
                aria-controls="wa-automation-panel"
                className={`choice-pill${automationStage === 'review' ? ' is-selected' : ''}`}
                onClick={() => setAutomationStage('review')}
              >
                2. Reseña Google post-corte
              </button>
            </div>

            <div
              id="wa-automation-panel"
              role="tabpanel"
              aria-labelledby={automationStage === 'reminder' ? 'tab-wa-reminder' : 'tab-wa-review'}
              className="wa-thread"
            >
              {automationStage === 'reminder' ? (
                <>
                  <div className="wa-bubble">
                    <span className="wa-bubble-tag">Recordatorio 24 h antes</span>
                    Hola <strong>{previewClientName}</strong>, te recordamos tu cita en{' '}
                    <strong>Chiel Barber Shop</strong> ({previewServiceName}) para {previewDayLabel.toLowerCase()} a las{' '}
                    <strong>{previewSlot}</strong>. Responde <strong>1</strong> para confirmar o <strong>2</strong> si
                    necesitas moverla.
                    <span className="wa-bubble-time">Automático · sin escribir manual</span>
                  </div>
                  <div className="wa-bubble">
                    <span className="wa-bubble-tag">Aviso 2 h antes</span>
                    Tu silla te espera a las <strong>{previewSlot}</strong> en Chiel Barber Shop (Santiago). Toca aquí
                    para abrir la ubicación exacta en Google Maps.
                    <span className="wa-bubble-time">Reduce faltas sin aviso</span>
                  </div>
                </>
              ) : (
                <div className="wa-bubble">
                  <span className="wa-bubble-tag">2 h después del corte</span>
                  ¡Gracias por visitarnos hoy, <strong>{previewClientName}</strong>! Si te gustó tu{' '}
                  <strong>{previewServiceName}</strong>, ¿nos regalas 15 segundos con una reseña en Google? Eso ayuda a
                  que más gente de Santiago nos encuentre. ⭐⭐⭐⭐⭐
                  <span className="wa-bubble-time">Sube tu perfil en Google Maps</span>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
