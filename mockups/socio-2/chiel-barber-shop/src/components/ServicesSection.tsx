import { useState } from 'react'
import { SERVICE_CATEGORIES, SERVICES, type ServiceCategory } from '../data/barbershop.ts'

interface ServicesSectionProps {
  selectedServiceId: string
  onChooseService: (serviceId: string) => void
}

export function ServicesSection({ selectedServiceId, onChooseService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'Todos' | ServiceCategory>('Todos')

  const filteredServices =
    activeCategory === 'Todos'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory)

  return (
    <section id="servicios" className="section">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Servicios y tarifas</p>
          <h2 className="section-title">Precios claros antes de sentarte</h2>
          <p className="section-subtitle">
            Elige el servicio que buscas y pasa directo a apartar tu horario sin tener que preguntar por chat.
          </p>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Filtrar servicios por categoría">
          {SERVICE_CATEGORIES.map((category) => {
            const active = category === activeCategory
            return (
              <button
                key={category}
                id={`tab-cat-${category}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="services-panel"
                className={`filter-tab${active ? ' is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            )
          })}
        </div>

        <div
          id="services-panel"
          role="tabpanel"
          aria-labelledby={`tab-cat-${activeCategory}`}
          className="services-grid"
        >
          {filteredServices.map((service) => {
            const isSelected = service.id === selectedServiceId
            return (
              <article
                key={service.id}
                className={`service-card${isSelected ? ' is-selected' : ''}`}
              >
                <div>
                  <div className="service-top">
                    <span className="service-cat">{service.category}</span>
                    <span className="service-price">RD$ {service.priceRd}</span>
                  </div>
                  <h3 className="service-name">{service.name}</h3>
                  <p className="service-desc">{service.description}</p>
                </div>

                <div className="service-footer">
                  <span className="service-duration">~{service.durationMin} min</span>
                  <button
                    type="button"
                    className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => onChooseService(service.id)}
                  >
                    {isSelected ? 'Elegido · Ir a cita' : 'Elegir y reservar'}
                  </button>
                </div>
              </article>
            )
          })}
        </div>

        <p className="reference-note">
          * Precios y tiempos de referencia editables: se ajustan a la lista oficial de Chiel Barber Shop antes de
          publicar.
        </p>
      </div>
    </section>
  )
}
