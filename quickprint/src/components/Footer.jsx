import { useLocation, useNavigate } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { SERVICES, SHOP_INFO } from '../data/services'

const CURRENT_YEAR = new Date().getFullYear()

const QUICK_NAV = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'pricing', label: 'Pricing & Order' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
]

export default function Footer({ onSelectService }) {
  const location = useLocation()
  const navigate = useNavigate()

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } })
      return
    }
    const el = document.getElementById(sectionId)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const handleServiceClick = (serviceId) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: 'order', serviceId } })
      return
    }
    onSelectService?.(serviceId)
  }

  return (
    <footer className="border-t border-slate-200 bg-[#172033] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.svg"
                alt="QuickPrint Logo"
                className="h-9 w-9 rounded-lg ring-1 ring-white/15"
              />
              <div>
                <span className="font-display block text-lg font-bold text-white">
                  {SHOP_INFO.brandName}
                </span>
                <span className="block text-xs text-slate-400">
                  Xerox &amp; Document Printing Shop
                </span>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {SHOP_INFO.tagline} Fast photocopies, sharp digital prints, spiral binding,
              and lamination ready when you arrive.
            </p>

            {/* Social Media Placeholders */}
            <div className="mt-6">
              <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Social Placeholders
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {['Instagram', 'Facebook', 'WhatsApp Channel'].map((social) => (
                  <button
                    key={social}
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
                  >
                    {social}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_NAV.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="text-slate-400 transition hover:text-white"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">
              Printing Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {SERVICES.slice(0, 6).map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => handleServiceClick(svc.id)}
                    className="text-left text-slate-400 transition hover:text-white"
                  >
                    {svc.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">Shop Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>{SHOP_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-blue-400" />
                <span>{SHOP_INFO.mobile}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-blue-400" />
                <span className="truncate">{SHOP_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            © {CURRENT_YEAR} {SHOP_INFO.brandName}. All rights reserved.
          </p>
          <p>Frontend Demo Prototype • Ready for backend &amp; Razorpay integration</p>
        </div>
      </div>
    </footer>
  )
}
