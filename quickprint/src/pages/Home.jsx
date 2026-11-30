import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import OrderForm from '../components/OrderForm'
import HowItWorks from '../components/HowItWorks'
import WhyChooseUs from '../components/WhyChooseUs'
import FAQ from '../components/FAQ'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import { SERVICES } from '../data/services'

function getDefaultDate() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const SECTION_IDS = ['home', 'services', 'pricing', 'how-it-works', 'contact']

export default function Home({ onNotify }) {
  const location = useLocation()
  const [activeSection, setActiveSection] = useState('home')
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [formData, setFormData] = useState(() => {
    const initialService =
      SERVICES.find((s) => s.id === location.state?.serviceId) || SERVICES[0]
    return {
      fullName: '',
      mobile: '',
      email: '',
      whatsapp: '',
      serviceId: initialService.id,
      colorMode: initialService.defaultColorMode,
      sided: 'single',
      paperSize: 'A4',
      customPaperDetails: '',
      pages: 1,
      copies: 1,
      bindingId: initialService.defaultBinding || 'none',
      completionDate: getDefaultDate(),
      deliveryId: 'pickup',
      deliveryAddress: '',
      message: '',
      paymentMethod: 'shop',
    }
  })

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleSelectService = (serviceId) => {
    const svc = SERVICES.find((s) => s.id === serviceId)
    if (!svc) return

    setFormData((prev) => ({
      ...prev,
      serviceId: svc.id,
      colorMode: svc.defaultColorMode,
      bindingId: svc.defaultBinding || prev.bindingId,
      sided: !svc.supportsDoubleSided ? 'single' : prev.sided,
    }))

    onNotify?.({
      type: 'info',
      title: `${svc.name} selected`,
      message: `Preselected in the order form (${svc.priceDisplay}).`,
    })

    scrollToSection('order')
  }

  // Handle cross-route scroll requests (e.g. from Order Confirmation)
  useEffect(() => {
    if (location.state?.scrollTo) {
      const target = location.state.scrollTo
      const timer = setTimeout(() => {
        scrollToSection(target)
      }, 100)
      return () => clearTimeout(timer)
    }
    return undefined
  }, [location.state])

  // Track active navigation section on scroll
  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean)
    if (elements.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-white text-[#172033]">
      <Navbar activeSection={activeSection} onNavigateSection={scrollToSection} />

      <main>
        <Hero
          onPlaceOrder={() => scrollToSection('order')}
          onExploreServices={() => scrollToSection('services')}
        />

        <Services
          selectedServiceId={formData.serviceId}
          onSelectService={handleSelectService}
        />

        <OrderForm
          formData={formData}
          setFormData={setFormData}
          uploadedFiles={uploadedFiles}
          setUploadedFiles={setUploadedFiles}
          onNotify={onNotify}
        />

        <HowItWorks />

        <WhyChooseUs />

        <FAQ />

        <Contact onNotify={onNotify} />
      </main>

      <Footer onSelectService={handleSelectService} />
    </div>
  )
}
