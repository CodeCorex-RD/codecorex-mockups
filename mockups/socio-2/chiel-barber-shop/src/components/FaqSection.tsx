import { useState } from 'react'
import { FAQ_ITEMS } from '../data/barbershop.ts'

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id)

  return (
    <section id="preguntas" className="section">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Preguntas frecuentes</p>
          <h2 className="section-title">Dudas rápidas antes de tu cita</h2>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id
            return (
              <div key={item.id} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`ans-${item.id}`}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true" style={{ color: 'var(--accent)', fontSize: 20 }}>
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <p id={`ans-${item.id}`} className="faq-answer">
                    {item.answer}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
