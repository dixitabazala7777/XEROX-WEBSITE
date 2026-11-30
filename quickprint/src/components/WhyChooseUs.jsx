import { motion } from 'framer-motion'
import {
  Award,
  Clock,
  Files,
  Headphones,
  ReceiptText,
  Sparkles,
} from 'lucide-react'

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Simple Online Ordering.',
    description:
      'Submit print jobs in under two minutes from your phone or laptop without standing in line.',
  },
  {
    icon: Award,
    title: 'Quality Printing.',
    description:
      'Calibrated commercial laser printers, rich colour tones, and clean 75–120 GSM paper stock.',
  },
  {
    icon: Files,
    title: 'Multiple File Uploads.',
    description:
      'Bundle lecture notes, project chapters, and cover sheets together in one organized order.',
  },
  {
    icon: ReceiptText,
    title: 'Transparent Pricing.',
    description:
      'See clear per-page, binding, and delivery estimates live before you confirm your request.',
  },
  {
    icon: Clock,
    title: 'Convenient Pickup.',
    description:
      'Walk in and collect ready-to-go prints, or choose local delivery for urgent submissions.',
  },
  {
    icon: Headphones,
    title: 'Friendly Customer Support.',
    description:
      'Add custom instructions for specific colour pages, margins, or urgent academic deadlines.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="border-y border-slate-100 bg-[#f8fafc] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wider text-violet-700 uppercase">
            Why Choose QuickPrint
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#172033] sm:text-3xl">
            Built for students, professionals, and everyday print runs
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Reliable local printing craft paired with a calm, modern ordering experience.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition hover:border-slate-300 hover:shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-4 text-base font-bold text-[#172033]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
