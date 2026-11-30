import { ArrowRight, Calculator, FileCheck2, Info, Loader2, ShieldAlert } from 'lucide-react'
import { PAYMENT_OPTIONS, formatCurrency } from '../data/services'

export default function OrderSummary({
  formData,
  estimate,
  uploadedFilesCount,
  isSubmitting,
}) {
  const {
    service,
    paper,
    binding,
    delivery,
    effectiveUnitPrice,
    safePages,
    safeCopies,
    printingCost,
    bindingCharges,
    deliveryCharges,
    estimatedTotal,
  } = estimate

  const selectedPayment =
    PAYMENT_OPTIONS.find((p) => p.id === formData.paymentMethod) || PAYMENT_OPTIONS[4]

  const effectiveColorLabel = service.supportsColorChoice
    ? formData.colorMode === 'colour'
      ? 'Colour'
      : 'Black & White'
    : service.defaultColorMode === 'colour'
      ? 'Colour'
      : 'Black & White'

  const effectiveSidedLabel = service.supportsDoubleSided
    ? formData.sided === 'double'
      ? 'Double-sided'
      : 'Single-sided'
    : 'Single-sided'

  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-[#172033]">
              Dynamic Order Summary
            </h3>
            <p className="text-xs text-slate-500">Updates automatically as you configure</p>
          </div>
        </div>
      </div>

      {/* Line-by-line summary */}
      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex items-start justify-between gap-4">
          <dt className="text-slate-500">Printing Service</dt>
          <dd className="text-right font-semibold text-[#172033]">{service.name}</dd>
        </div>

        <div className="flex items-start justify-between gap-4">
          <dt className="text-slate-500">Printing Type</dt>
          <dd className="text-right font-medium text-[#172033]">
            {effectiveColorLabel} • {effectiveSidedLabel}
          </dd>
        </div>

        <div className="flex items-start justify-between gap-4">
          <dt className="text-slate-500">Paper Size</dt>
          <dd className="text-right font-medium text-[#172033]">{paper.label}</dd>
        </div>

        <div className="flex items-start justify-between gap-4">
          <dt className="text-slate-500">Number of Pages</dt>
          <dd className="text-right font-medium text-[#172033]">
            {safePages} {safePages === 1 ? 'page' : 'pages'}
          </dd>
        </div>

        <div className="flex items-start justify-between gap-4">
          <dt className="text-slate-500">Number of Copies</dt>
          <dd className="text-right font-medium text-[#172033]">
            {safeCopies} {safeCopies === 1 ? 'copy' : 'copies'}
          </dd>
        </div>

        <div className="flex items-start justify-between gap-4">
          <dt className="text-slate-500">Attached Documents</dt>
          <dd className="inline-flex items-center gap-1.5 text-right font-medium text-[#172033]">
            <FileCheck2 className="h-4 w-4 text-blue-600" />
            <span>
              {uploadedFilesCount} {uploadedFilesCount === 1 ? 'file' : 'files'}
            </span>
          </dd>
        </div>
      </dl>

      {/* Price Breakdown */}
      <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm">
        <div className="flex items-center justify-between text-slate-600">
          <span>
            Print Cost ({formatCurrency(effectiveUnitPrice)} × {safePages} × {safeCopies})
          </span>
          <span className="font-semibold text-[#172033]">
            {formatCurrency(printingCost)}
          </span>
        </div>

        <div className="flex items-center justify-between text-slate-600">
          <span>
            Binding ({binding.label}
            {binding.price > 0 && safeCopies > 1 ? ` × ${safeCopies}` : ''})
          </span>
          <span className="font-semibold text-[#172033]">
            {bindingCharges > 0 ? formatCurrency(bindingCharges) : '₹0'}
          </span>
        </div>

        <div className="flex items-center justify-between text-slate-600">
          <span>Delivery ({delivery.label})</span>
          <span className="font-semibold text-[#172033]">
            {deliveryCharges > 0 ? formatCurrency(deliveryCharges) : 'Free (₹0)'}
          </span>
        </div>
      </div>

      {/* Estimated Total */}
      <div className="mt-5 rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50/80 to-violet-50/70 p-4">
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-sm font-semibold text-[#172033]">Estimated Total</span>
          <span className="font-display text-2xl font-extrabold text-blue-700">
            {formatCurrency(estimatedTotal)}
          </span>
        </div>
        <p className="mt-1.5 text-xs text-slate-600">
          Payment Preference:{' '}
          <span className="font-semibold text-[#172033]">{selectedPayment.label}</span>
          {selectedPayment.online && ' (Online payment coming soon)'}
        </p>
      </div>

      {/* Shop confirmation disclaimer */}
      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-[#f8fafc] p-3 text-xs leading-relaxed text-slate-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
        <p>
          Final pricing may vary depending on the uploaded documents and will be
          confirmed by the shop.
        </p>
      </div>

      {/* Submit CTA */}
      <button
        type="submit"
        form="quickprint-order-form"
        disabled={isSubmitting}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Preparing Demo Summary...</span>
          </>
        ) : (
          <>
            <span>Submit My Order</span>
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>

      <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
        <ShieldAlert className="h-3.5 w-3.5 text-slate-400" />
        <span>Frontend Demo — No actual order or payment is sent</span>
      </div>
    </aside>
  )
}
