import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { SHOP_INFO } from '../data/services'

export default function Contact({ onNotify }) {
  const handleContactAction = (channel) => {
    onNotify?.({
      type: 'info',
      title: `${channel} Placeholder`,
      message: `Update ${channel} details inside src/data/services.js before going live.`,
    })
  }

  return (
    <section
      id="contact"
      className="border-t border-slate-100 bg-[#f8fafc] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Shop Details (Editable Placeholders) */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
              Visit or Reach Out
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#172033] sm:text-3xl">
              Contact QuickPrint
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Have bulk thesis prints, custom paper requests, or questions about your
              files? Connect with our print counter using the placeholders below.
            </p>

            <div className="mt-7 space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                    Shop Address
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#172033]">
                    {SHOP_INFO.address}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                      Mobile Number
                    </p>
                    <p className="mt-0.5 truncate text-sm font-medium text-[#172033]">
                      {SHOP_INFO.mobile}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                      WhatsApp Number
                    </p>
                    <p className="mt-0.5 truncate text-sm font-medium text-[#172033]">
                      {SHOP_INFO.whatsapp}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                      Email Address
                    </p>
                    <p className="mt-0.5 truncate text-sm font-medium text-[#172033]">
                      {SHOP_INFO.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#172033]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                      Opening Hours
                    </p>
                    {SHOP_INFO.openingHours.map((line) => (
                      <p key={line} className="mt-0.5 text-xs font-medium text-[#172033]">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handleContactAction('Contact Email / Phone')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#172033] px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700"
              >
                <Send className="h-4 w-4" />
                Contact Us
              </button>

              <button
                type="button"
                onClick={() => handleContactAction('WhatsApp')}
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </button>
            </div>
          </div>

          {/* Right: Google Maps Embed Placeholder */}
          <div className="lg:col-span-6">
            <div className="flex h-full min-h-[340px] flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
                {/* Subtle map grid lines */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] [background-size:36px_36px] opacity-50"
                />

                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md shadow-blue-600/20">
                  <MapPin className="h-7 w-7" />
                </div>

                <h3 className="font-display relative z-10 mt-4 text-base font-bold text-[#172033]">
                  Google Maps Embed Placeholder
                </h3>
                <p className="relative z-10 mt-2 max-w-sm text-xs leading-relaxed text-slate-600">
                  {SHOP_INFO.mapsEmbedPlaceholderNote}
                </p>

                <div className="relative z-10 mt-4 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 shadow-2xs">
                  Location: {SHOP_INFO.address}
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between px-1 text-xs text-slate-500">
                <span>Editable shop coordinates &amp; iframe container</span>
                <span className="font-semibold text-blue-600">Pickup Counter Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
