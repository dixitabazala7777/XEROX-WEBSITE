import { motion } from 'framer-motion'
import { CheckSquare, FileUp, Layers, PackageCheck } from 'lucide-react'

const STEPS = [
  {
    number: '01',
    title: 'Choose Your Service.',
    description:
      'Pick from Xerox, document printing, photo prints, lamination, or project binding.',
    icon: Layers,
  },
  {
    number: '02',
    title: 'Upload Your Documents.',
    description:
      'Drag and drop single or multiple PDF, Word, or image files up to 10 MB each.',
    icon: FileUp,
  },
  {
    number: '03',
    title: 'Confirm Your Requirements.',
    description:
      'Select paper size, colour mode, copies, binding, and review your live estimated price.',
    icon: CheckSquare,
  },
  {
    number: '04',
    title: 'Collect Your Prints.',
    description:
      'Pick up neatly packed prints at the shop counter without waiting in line, or request local delivery.',
    icon: PackageCheck,
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
            How It Works
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#172033] sm:text-3xl">
            From file upload to crisp prints in four simple steps
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Skip the crowded counter USB transfers and print queue delays.
          </p>
        </div>

        {/* Desktop Horizontal Stepper & Mobile Vertical Stepper */}
        <div className="relative mt-12">
          {/* Connecting horizontal line on desktop */}
          <div
            aria-hidden="true"
            className="absolute top-8 right-12 left-12 hidden h-0.5 bg-slate-200 lg:block"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((step, idx) => {
              const Icon = step.icon
              const isLast = idx === STEPS.length - 1
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="relative flex gap-4 lg:flex-col lg:items-center lg:text-center"
                >
                  {/* Mobile vertical line */}
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="absolute top-14 bottom-[-2rem] left-7 w-0.5 bg-slate-200 lg:hidden"
                    />
                  )}

                  {/* Step Badge */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white text-blue-600 shadow-xs lg:h-16 lg:w-16">
                    <Icon className="h-6 w-6" />
                    <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#172033] text-[11px] font-bold text-white">
                      {idx + 1}
                    </span>
                  </div>

                  {/* Step Content */}
                  <div className="pt-1 lg:pt-3">
                    <span className="text-[11px] font-semibold tracking-wider text-violet-700 uppercase">
                      Step {idx + 1}
                    </span>
                    <h3 className="font-display mt-1 text-base font-bold text-[#172033]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
