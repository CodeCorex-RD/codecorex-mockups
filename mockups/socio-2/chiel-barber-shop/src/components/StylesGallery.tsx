import { STYLE_GALLERY, type StyleShowcase } from '../data/barbershop.ts'

function StyleIllustration({ variant }: { variant: StyleShowcase['accentVariant'] }) {
  return (
    <svg
      viewBox="0 0 280 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
      }}
    >
      <rect width="280" height="140" fill="#13161E" />
      <path d="M0 105L280 40V140H0V105Z" fill="#1B202C" />
      {variant === 'fade' && (
        <>
          <circle cx="205" cy="54" r="38" stroke="#D4A254" strokeWidth="1.5" strokeOpacity="0.45" />
          <path d="M32 42H132M32 58H110M32 74H86" stroke="#D4A254" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {variant === 'taper' && (
        <>
          <path d="M40 96C80 46 150 38 228 60" stroke="#D4A254" strokeWidth="3" strokeLinecap="round" />
          <path d="M40 110C88 68 152 60 228 78" stroke="#F4F1EA" strokeOpacity="0.25" strokeWidth="1.5" />
        </>
      )}
      {variant === 'beard' && (
        <>
          <path d="M45 35L145 95L235 45" stroke="#D4A254" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="145" cy="95" r="5" fill="#C94A3D" />
        </>
      )}
      {variant === 'combo' && (
        <>
          <rect x="34" y="34" width="64" height="64" rx="12" stroke="#D4A254" strokeWidth="2" />
          <path d="M122 50H234M122 70H202M122 90H174" stroke="#F4F1EA" strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {variant === 'lineup' && (
        <>
          <path d="M36 42H236M36 42V92" stroke="#D4A254" strokeWidth="3" strokeLinecap="round" />
          <path d="M68 68H206" stroke="#C94A3D" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {variant === 'classic' && (
        <>
          <circle cx="140" cy="64" r="42" stroke="#F4F1EA" strokeOpacity="0.22" strokeWidth="1.5" />
          <path d="M98 64H182M140 22V106" stroke="#D4A254" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}

export function StylesGallery() {
  return (
    <section id="estilos" className="section">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Galería de trabajos</p>
          <h2 className="section-title">Cortes y acabados listos para lucir tus fotos</h2>
          <p className="section-subtitle">
            Espacio preparado para mostrar 6 fotos reales de tus cortes y barbas desde el celular del cliente.
          </p>
        </div>

        <div className="styles-grid">
          {STYLE_GALLERY.map((item) => (
            <article key={item.id} className="style-card">
              <div className="style-art">
                <StyleIllustration variant={item.accentVariant} />
                <span className="style-tag">{item.tag}</span>
                <span className="style-tag">{item.duration}</span>
              </div>
              <div className="style-body">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
