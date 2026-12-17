import { SAMPLE_REVIEWS, TRUST_PILLARS } from '../data/barbershop.ts'

export function TrustAndReviews() {
  return (
    <section className="section" aria-labelledby="confianza-titulo">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Confianza y reseñas</p>
          <h2 id="confianza-titulo" className="section-title">
            Buen servicio en la silla y prueba social en Google
          </h2>
          <p className="section-subtitle">
            Las reseñas de abajo son ilustrativas para mostrar cómo lucirán los comentarios reales de tus clientes.
          </p>
        </div>

        <div className="pillars-grid">
          {TRUST_PILLARS.map((pillar) => (
            <article key={pillar.title} className="panel-card">
              <h3 style={{ marginTop: 0, marginBottom: 8, fontSize: 18, color: 'var(--accent)' }}>
                {pillar.title}
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--muted)' }}>{pillar.detail}</p>
            </article>
          ))}
        </div>

        <div className="reviews-grid">
          {SAMPLE_REVIEWS.map((review) => (
            <article key={review.id} className="panel-card">
              <div className="review-stars" aria-label="Ejemplo de 5 estrellas">
                ★★★★★
              </div>
              <p className="review-quote">{review.quote}</p>
              <div className="review-author">
                <strong>{review.author}</strong> · {review.service}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
