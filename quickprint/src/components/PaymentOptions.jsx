import {
  CheckCircle2,
  CreditCard,
  Info,
  QrCode,
  Smartphone,
  Store,
  Wallet,
} from 'lucide-react'
import { PAYMENT_OPTIONS } from '../data/services'

const PAYMENT_ICONS = {
  QrCode,
  Smartphone,
  Wallet,
  CreditCard,
  Store,
}

export default function PaymentOptions({ selectedMethod, onSelectMethod }) {
  const activeOption =
    PAYMENT_OPTIONS.find((opt) => opt.id === selectedMethod) || PAYMENT_OPTIONS[4]

  return (
    <div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {PAYMENT_OPTIONS.map((option) => {
          const Icon = PAYMENT_ICONS[option.icon] || CreditCard
          const isSelected = selectedMethod === option.id

          return (
            <label
              key={option.id}
              className={`relative flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition ${
                isSelected
                  ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-600/15'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
              } ${option.id === 'shop' ? 'sm:col-span-2' : ''}`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={option.id}
                checked={isSelected}
                onChange={() => onSelectMethod(option.id)}
                className="sr-only"
              />

              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                  isSelected
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-[#172033]'
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#172033]">
                    {option.label}
                  </span>

                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border transition ${
                      isSelected
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {isSelected && <CheckCircle2 className="h-3.5 w-3.5" />}
                  </span>
                </div>

                <p className="mt-1 text-xs text-slate-600">{option.description}</p>

                {!option.online && (
                  <span className="mt-2 inline-block rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                    Recommended for pickup orders
                  </span>
                )}
              </div>
            </label>
          )
        })}
      </div>

      {/* Explicit Frontend-Only Payment Notice */}
      {activeOption.online ? (
        <div
          role="status"
          className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-2.5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div>
              <p className="text-sm font-semibold text-amber-900">
                Online payment will be available soon.
              </p>
              <p className="mt-0.5 text-xs text-amber-800">
                Razorpay / UPI gateway integration is planned for the next phase. You can
                switch to Pay at Shop right now.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSelectMethod('shop')}
            className="shrink-0 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 transition hover:bg-amber-100"
          >
            Select Pay at Shop
          </button>
        </div>
      ) : (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          <p>
            <span className="font-semibold">Pay at Shop selected:</span> Pay directly at
            the QuickPrint counter via cash or QR when collecting your documents.
          </p>
        </div>
      )}
    </div>
  )
}
