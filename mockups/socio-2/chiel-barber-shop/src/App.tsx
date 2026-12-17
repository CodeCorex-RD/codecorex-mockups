import { useState } from 'react'
import { Route, Routes } from 'react-router'
import { BookingSimulator } from './components/BookingSimulator.tsx'
import { FaqSection } from './components/FaqSection.tsx'
import { Footer } from './components/Footer.tsx'
import { Hero } from './components/Hero.tsx'
import { LocationSection } from './components/LocationSection.tsx'
import { Navbar } from './components/Navbar.tsx'
import { ServicesSection } from './components/ServicesSection.tsx'
import { StylesGallery } from './components/StylesGallery.tsx'
import { TrustAndReviews } from './components/TrustAndReviews.tsx'
import { SERVICES, TIME_SLOTS } from './data/barbershop.ts'

function LandingPage() {
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES[0].id)
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[1])

  function scrollToSection(sectionId: string) {
    const target = document.getElementById(sectionId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  function handleChooseService(serviceId: string) {
    setSelectedServiceId(serviceId)
    scrollToSection('reservar')
  }

  function handleSelectQuickSlot(slot: string) {
    setSelectedSlot(slot)
    scrollToSection('reservar')
  }

  return (
    <>
      <Navbar onNavigate={scrollToSection} />
      <main>
        <Hero onSelectQuickSlot={handleSelectQuickSlot} onNavigate={scrollToSection} />
        <ServicesSection selectedServiceId={selectedServiceId} onChooseService={handleChooseService} />
        <BookingSimulator
          selectedServiceId={selectedServiceId}
          onChangeService={setSelectedServiceId}
          selectedSlot={selectedSlot}
          onChangeSlot={setSelectedSlot}
        />
        <StylesGallery />
        <LocationSection />
        <TrustAndReviews />
        <FaqSection />
      </main>
      <Footer onNavigate={scrollToSection} />
    </>
  )
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="*" element={<LandingPage />} />
    </Routes>
  )
}
