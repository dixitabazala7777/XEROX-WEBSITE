import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Files,
  MapPin,
  Printer,
  Sparkles,
} from 'lucide-react'

const TRUST_INDICATORS = [
  {
    icon: Sparkles,
    label: 'Easy Online Ordering',
  },
  {
    icon: Files,
    label: 'Multiple File Uploads',
  },
  {
    icon: MapPin,
    label: 'Convenient Pickup',
  },
]

export default function Hero({ onPlaceOrder, onExploreServices }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-slate-50/70 via-white to-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left column: Headline & actions */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/80 px-3.5 py-1.5 text-xs font-semibold text-blue-700">
            <Printer className="h-3.5 w-3.5" />
            <span>Same-Day Printing, Binding &amp; Xerox</span>
          </div>

          <h1 className="font-display text-3xl leading-[1.15] font-extrabold tracking-tight text-[#172033] sm:text-4xl lg:text-[2.85rem]">
            Your Printing Needs, Just a Click Away.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            From everyday photocopies to important project documents, get quality
            printing without waiting in long queues.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onPlaceOrder}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
            >
              Place an Order
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onExploreServices}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-[#172033] shadow-xs transition hover:border-slate-300 hover:bg-slate-50 focus:ring-2 focus:ring-slate-300 focus:outline-none"
            >
              Explore Services
            </button>
          </div>

          {/* Trust indicators */}
          <div className="mt-9 grid grid-cols-1 gap-3 border-t border-slate-200/80 pt-6 sm:grid-cols-3">
            {TRUST_INDICATORS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-700">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-slate-700">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right column: Printing studio visual */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="lg:col-span-6"
        >
          <div className="relative rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xl shadow-slate-900/5">
            <div className="overflow-hidden rounded-xl bg-slate-100">
              <img
                src="/images/hero-printing.jpg"
                alt="Modern multifunction printer with crisp stacked A4 paper, spiral-bound report, and colour prints"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            {/* Clean editorial spec bar */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#f8fafc] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span className="text-xs font-semibold text-[#172033] sm:text-sm">
                  A4 &amp; A3 Laser Prints • Spiral Binding • Lamination
                </span>
              </div>
              <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                Starting ₹2/page
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
