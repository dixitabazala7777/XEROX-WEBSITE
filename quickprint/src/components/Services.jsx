import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Copy,
  CreditCard,
  FileBadge,
  FileText,
  FolderKanban,
  Image,
  Palette,
  ScanLine,
  ShieldCheck,
} from 'lucide-react'
import { SERVICES } from '../data/services'

const ICON_MAP = {
  Copy,
  Palette,
  FileText,
  Image,
  BookOpen,
  ShieldCheck,
  FileBadge,
  FolderKanban,
  ScanLine,
  CreditCard,
}

export default function Services({ selectedServiceId, onSelectService }) {
  return (
    <section id="services" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
              Our Printing Services
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#172033] sm:text-3xl">
              Everything you need from quick photocopies to bound projects
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Transparent starting prices with crisp laser output. Select any service
              below to jump straight to the order form with your option preselected.
            </p>
          </div>
          <div className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-medium text-slate-600">
            Bulk &amp; academic discounts confirmed at shop counter
          </div>
        </div>

        {/* 10 Services Responsive Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon] || FileText
            const isSelected = selectedServiceId === service.id

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.25) }}
                className={`group flex flex-col justify-between rounded-2xl border p-5 transition-all duration-200 ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50/30 shadow-md shadow-blue-900/5'
                    : 'border-slate-200 bg-white shadow-xs hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-[#172033] group-hover:bg-blue-50 group-hover:text-blue-700'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-lg bg-violet-50 px-2.5 py-1 text-xs font-bold text-violet-700">
                      {service.priceDisplay}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-base font-bold text-[#172033]">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                      isSelected
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-[#f8fafc] text-[#172033] hover:bg-[#172033] hover:text-white'
                    }`}
                  >
                    <span>{isSelected ? 'Selected — Order Now' : 'Order Now'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
