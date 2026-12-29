interface FooterProps {
  onNavigate: (sectionId: string) => void
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <>
      <section className="section" aria-label="Llamado final">
        <div className="container">
          <div className="cta-band">
            <div>
              <p className="eyebrow" style={{ marginBottom: 6 }}>
                Lista para publicar con tus datos
              </p>
              <h2 className="section-title" style={{ fontSize: 'clamp(26px, 3.6vw, 36px)' }}>
                Completa tu Google Maps y empieza a recibir turnos ordenados
              </h2>
            </div>
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('reservar')}>
              Probar reserva ahora
            </button>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>Chiel Barber Shop · Santiago de los Caballeros, RD</span>
          <span>Maqueta interactiva preparada por CodeCoreX — datos de referencia para demostración.</span>
        </div>
      </footer>
    </>
  )
}
