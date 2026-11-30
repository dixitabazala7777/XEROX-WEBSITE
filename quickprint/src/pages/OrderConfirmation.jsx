import { useEffect, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  FileText,
  Printer,
  RotateCcw,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { PAYMENT_OPTIONS, formatCurrency } from '../data/services'

export default function OrderConfirmation() {
  const location = useLocation()
  const navigate = useNavigate()

  const order = useMemo(() => {
    if (location.state?.order) return location.state.order
    try {
      const saved = sessionStorage.getItem('quickprint_demo_order')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  }, [location.state])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  if (!order) {
    return (
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#172033]">
        <Navbar />
        <main className="flex flex-1 items-center justify-center px-4 py-20">
          <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Printer className="h-6 w-6" />
            </div>
            <h1 className="font-display mt-4 text-xl font-bold text-[#172033]">
              No Active Demo Order Found
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Start by selecting a printing service and uploading your documents in the
              order form.
            </p>
            <button
              type="button"
              onClick={() => navigate('/', { state: { scrollTo: 'order' } })}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <ArrowLeft className="h-4 w-4" />
              Go to Order Form
            </button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const paymentMeta =
    PAYMENT_OPTIONS.find((p) => p.id === order.printing.paymentMethod) ||
    PAYMENT_OPTIONS[4]

  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#172033]">
      <Navbar />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-6"
          >
            {/* Honest Frontend Demo Banner */}
            <div
              role="note"
              className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950 shadow-2xs"
            >
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div className="text-sm leading-relaxed">
                <p className="font-bold">Frontend Demo Notice</p>
                <p className="mt-0.5 text-amber-900">
                  This is a frontend demo preview. No actual order, uploaded files,
                  email notification, or online payment has been sent to the shop.
                </p>
              </div>
            </div>

            {/* Main Confirmation Card */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {/* Top Header */}
              <div className="border-b border-slate-100 bg-gradient-to-r from-blue-50/70 via-white to-violet-50/70 px-6 py-7 sm:px-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="inline-block rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-800">
                        Demo Summary Generated
                      </span>
                      <h1 className="font-display mt-1.5 text-2xl font-bold text-[#172033]">
                        Thank you, {order.customer.fullName}!
                      </h1>
                      <p className="mt-1 text-sm text-slate-600">
                        Your print job configuration and document summary are ready below.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-left sm:text-right">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                      Demo Order ID
                    </p>
                    <p className="font-display mt-0.5 text-base font-bold text-blue-700">
                      {order.orderId}
                    </p>
                  </div>
                </div>
              </div>

              {/* Body Details */}
              <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 md:grid-cols-2">
                {/* Customer & Delivery Info */}
                <div className="space-y-6">
                  <div>
                    <h2 className="font-display text-sm font-bold tracking-wider text-slate-400 uppercase">
                      Customer Details
                    </h2>
                    <dl className="mt-3 space-y-2 text-sm">
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-500">Name</dt>
                        <dd className="font-semibold text-[#172033]">
                          {order.customer.fullName}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-500">Mobile</dt>
                        <dd className="font-medium text-[#172033]">
                          {order.customer.mobile}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-500">Email</dt>
                        <dd className="font-medium text-[#172033]">
                          {order.customer.email}
                        </dd>
                      </div>
                      {order.customer.whatsapp && (
                        <div className="flex justify-between gap-4">
                          <dt className="text-slate-500">WhatsApp</dt>
                          <dd className="font-medium text-[#172033]">
                            {order.customer.whatsapp}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div>
                    <h2 className="font-display text-sm font-bold tracking-wider text-slate-400 uppercase">
                      Uploaded Documents ({order.files.length})
                    </h2>
                    <ul className="mt-3 space-y-2">
                      {order.files.map((file) => (
                        <li
                          key={file.id}
                          className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#f8fafc] px-3.5 py-2.5 text-sm"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <FileText className="h-4 w-4 shrink-0 text-blue-600" />
                            <span className="truncate font-medium text-[#172033]">
                              {file.name}
                            </span>
                          </div>
                          <span className="shrink-0 text-xs text-slate-500">
                            {file.extension} • {file.formattedSize}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {order.printing.message && (
                    <div>
                      <h2 className="font-display text-sm font-bold tracking-wider text-slate-400 uppercase">
                        Special Instructions
                      </h2>
                      <p className="mt-2 rounded-xl border border-slate-200 bg-[#f8fafc] p-3.5 text-sm text-slate-700">
                        {order.printing.message}
                      </p>
                    </div>
                  )}
                </div>

                {/* Printing Specs & Price Breakdown */}
                <div className="space-y-6">
                  <div>
                    <h2 className="font-display text-sm font-bold tracking-wider text-slate-400 uppercase">
                      Printing Summary
                    </h2>
                    <dl className="mt-3 space-y-2 text-sm">
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-500">Selected Service</dt>
                        <dd className="font-semibold text-[#172033]">
                          {order.printing.serviceName}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-500">Colour &amp; Sides</dt>
                        <dd className="font-medium text-[#172033]">
                          {order.printing.colorMode === 'colour'
                            ? 'Colour'
                            : 'Black & White'}{' '}
                          •{' '}
                          {order.printing.sided === 'double'
                            ? 'Double-sided'
                            : 'Single-sided'}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-500">Paper Size</dt>
                        <dd className="font-medium text-[#172033]">
                          {order.printing.paperSize}
                          {order.printing.customPaperDetails
                            ? ` (${order.printing.customPaperDetails})`
                            : ''}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-500">Pages × Copies</dt>
                        <dd className="font-medium text-[#172033]">
                          {order.printing.pages} pages × {order.printing.copies} copies
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-500">Binding</dt>
                        <dd className="font-medium text-[#172033]">
                          {order.printing.bindingLabel}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-500">Required By</dt>
                        <dd className="font-medium text-[#172033]">
                          {order.printing.completionDate}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-500">Fulfillment</dt>
                        <dd className="font-medium text-[#172033]">
                          {order.printing.deliveryLabel}
                        </dd>
                      </div>
                      {order.printing.deliveryAddress && (
                        <div className="flex justify-between gap-4">
                          <dt className="text-slate-500">Delivery Address</dt>
                          <dd className="text-right font-medium text-[#172033]">
                            {order.printing.deliveryAddress}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  {/* Cost Breakdown */}
                  <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-slate-600">
                        <span>Printing Cost</span>
                        <span className="font-semibold text-[#172033]">
                          {formatCurrency(order.pricing.printingCost)}
                        </span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Binding Charges</span>
                        <span className="font-semibold text-[#172033]">
                          {formatCurrency(order.pricing.bindingCharges)}
                        </span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Delivery Charges</span>
                        <span className="font-semibold text-[#172033]">
                          {formatCurrency(order.pricing.deliveryCharges)}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between border-t border-slate-200 pt-3">
                        <span className="font-bold text-[#172033]">Estimated Total</span>
                        <span className="font-display text-xl font-extrabold text-blue-700">
                          {formatCurrency(order.pricing.estimatedTotal)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 border-t border-slate-200 pt-3 text-xs text-slate-600">
                      <p>
                        <span className="font-semibold text-[#172033]">
                          Payment Selection:
                        </span>{' '}
                        {paymentMeta.label}
                        {paymentMeta.online
                          ? ' — Online payment will be available soon (not charged).'
                          : ' — Pay when collecting at shop.'}
                      </p>
                      <p className="mt-1 text-slate-500">
                        Final pricing may vary depending on the uploaded documents and
                        will be confirmed by the shop.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-col justify-between gap-3 border-t border-slate-100 bg-slate-50 px-6 py-5 sm:flex-row sm:px-8">
                <button
                  type="button"
                  onClick={() => navigate('/', { state: { scrollTo: 'order' } })}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700"
                >
                  <RotateCcw className="h-4 w-4" />
                  Place Another Order
                </button>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#172033] transition hover:bg-slate-100"
                  >
                    <Printer className="h-4 w-4" />
                    Print Summary
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate('/')}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#172033] transition hover:bg-slate-100"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Home
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
