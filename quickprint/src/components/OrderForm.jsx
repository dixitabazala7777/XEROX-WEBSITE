import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AlertCircle,
  Calendar,
  FileUp,
  Layers,
  MessageSquareText,
  Minus,
  Plus,
  Printer,
  User,
  WalletCards,
} from 'lucide-react'
import {
  BINDING_OPTIONS,
  DELIVERY_OPTIONS,
  PAPER_SIZES,
  SERVICES,
  calculateOrderEstimate,
  formatCurrency,
} from '../data/services'
import FileUpload from './FileUpload'
import OrderSummary from './OrderSummary'
import PaymentOptions from './PaymentOptions'

function getTodayDateString() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function generateDemoOrderId() {
  const randomCode = Math.random().toString(36).substring(2, 6).toUpperCase()
  const timeSuffix = String(Date.now()).slice(-4)
  return `QP-DEMO-${timeSuffix}${randomCode}`
}

function normalizeDigits(phone) {
  return phone.replace(/[\s\-()+]/g, '')
}

export default function OrderForm({
  formData,
  setFormData,
  uploadedFiles,
  setUploadedFiles,
  onNotify,
}) {
  const navigate = useNavigate()
  const [errors, setErrors] = useState({})
  const [sameAsMobile, setSameAsMobile] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const today = getTodayDateString()
  const estimate = calculateOrderEstimate(formData)
  const selectedService = estimate.service

  const updateField = (field, value) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value }
      if (field === 'mobile' && sameAsMobile) {
        next.whatsapp = value
      }
      return next
    })
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev }
        delete copy[field]
        return copy
      })
    }
  }

  const handleServiceChange = (newServiceId) => {
    const svc = SERVICES.find((s) => s.id === newServiceId)
    setFormData((prev) => ({
      ...prev,
      serviceId: newServiceId,
      colorMode: svc ? svc.defaultColorMode : prev.colorMode,
      bindingId: svc?.defaultBinding ? svc.defaultBinding : prev.bindingId,
      sided: svc && !svc.supportsDoubleSided ? 'single' : prev.sided,
    }))
  }

  const handleToggleSameAsMobile = (checked) => {
    setSameAsMobile(checked)
    if (checked) {
      setFormData((prev) => ({ ...prev, whatsapp: prev.mobile }))
      setErrors((prev) => {
        const copy = { ...prev }
        delete copy.whatsapp
        return copy
      })
    }
  }

  const validateForm = () => {
    const nextErrors = {}

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).'
    }

    const mobileDigits = normalizeDigits(formData.mobile)
    if (!mobileDigits) {
      nextErrors.mobile = 'Mobile number is required.'
    } else if (!/^\d{10,13}$/.test(mobileDigits)) {
      nextErrors.mobile = 'Enter a valid 10-digit mobile number.'
    }

    const emailTrimmed = formData.email.trim()
    if (!emailTrimmed) {
      nextErrors.email = 'Email address is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (formData.whatsapp.trim()) {
      const waDigits = normalizeDigits(formData.whatsapp)
      if (!/^\d{10,13}$/.test(waDigits)) {
        nextErrors.whatsapp = 'WhatsApp number must be 10–13 digits.'
      }
    }

    if (!formData.pages || Number(formData.pages) < 1) {
      nextErrors.pages = 'Number of pages must be at least 1.'
    }

    if (!formData.copies || Number(formData.copies) < 1) {
      nextErrors.copies = 'Number of copies must be at least 1.'
    }

    if (!formData.completionDate) {
      nextErrors.completionDate = 'Please select a required completion date.'
    } else if (formData.completionDate < today) {
      nextErrors.completionDate = 'Completion date cannot be in the past.'
    }

    if (uploadedFiles.length === 0) {
      nextErrors.files = 'Please upload at least one document (PDF, DOC, DOCX, JPG, PNG).'
    } else if (uploadedFiles.some((f) => f.status === 'uploading')) {
      nextErrors.files = 'Please wait a moment for your files to finish preparing.'
    }

    return nextErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateForm()

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      const firstErrorMsg = Object.values(validationErrors)[0]
      onNotify?.({
        type: 'error',
        title: 'Please check your order details',
        message: firstErrorMsg,
      })

      const firstKey = Object.keys(validationErrors)[0]
      const targetEl = document.getElementById(`field-${firstKey}`)
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
      return
    }

    setIsSubmitting(true)

    setTimeout(() => {
      const orderPayload = {
        orderId: generateDemoOrderId(),
        createdAt: new Date().toISOString(),
        customer: {
          fullName: formData.fullName.trim(),
          mobile: formData.mobile.trim(),
          email: formData.email.trim(),
          whatsapp: formData.whatsapp.trim(),
        },
        printing: {
          serviceId: formData.serviceId,
          serviceName: selectedService.name,
          colorMode: selectedService.supportsColorChoice
            ? formData.colorMode
            : selectedService.defaultColorMode,
          sided: selectedService.supportsDoubleSided ? formData.sided : 'single',
          paperSize: formData.paperSize,
          customPaperDetails: formData.customPaperDetails.trim(),
          pages: estimate.safePages,
          copies: estimate.safeCopies,
          bindingLabel: estimate.binding.label,
          completionDate: formData.completionDate,
          deliveryLabel: estimate.delivery.label,
          deliveryAddress: formData.deliveryAddress.trim(),
          message: formData.message.trim(),
          paymentMethod: formData.paymentMethod,
        },
        files: uploadedFiles.map((f) => ({
          id: f.id,
          name: f.name,
          formattedSize: f.formattedSize,
          extension: f.extension,
          typeLabel: f.typeLabel,
        })),
        pricing: {
          effectiveUnitPrice: estimate.effectiveUnitPrice,
          printingCost: estimate.printingCost,
          bindingCharges: estimate.bindingCharges,
          deliveryCharges: estimate.deliveryCharges,
          estimatedTotal: estimate.estimatedTotal,
        },
      }

      try {
        sessionStorage.setItem('quickprint_demo_order', JSON.stringify(orderPayload))
      } catch {
        // Ignore storage errors in private browsing modes
      }

      setIsSubmitting(false)
      navigate('/order-confirmation', { state: { order: orderPayload } })
    }, 550)
  }

  return (
    <section
      id="pricing"
      className="border-y border-slate-100 bg-[#f8fafc] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Transparent Pricing Strip */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
            Instant Quote &amp; Online Order
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#172033] sm:text-3xl">
            Configure your print job &amp; check live pricing
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Upload your documents, pick paper and binding preferences, and review your
            estimated total before submitting.
          </p>
        </div>

        {/* Transparent Base Pricing Highlights */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200/90 bg-white px-4 py-3">
            <p className="text-xs font-medium text-slate-500">B&amp;W Xerox (A4)</p>
            <p className="mt-0.5 text-sm font-bold text-[#172033]">
              ₹2/page <span className="text-xs font-normal text-slate-500">(₹1.5 double-sided)</span>
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/90 bg-white px-4 py-3">
            <p className="text-xs font-medium text-slate-500">Colour Printing (A4)</p>
            <p className="mt-0.5 text-sm font-bold text-[#172033]">
              ₹10/page <span className="text-xs font-normal text-slate-500">(₹9 double-sided)</span>
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/90 bg-white px-4 py-3">
            <p className="text-xs font-medium text-slate-500">Spiral Binding</p>
            <p className="mt-0.5 text-sm font-bold text-[#172033]">
              ₹30/copy <span className="text-xs font-normal text-slate-500">(Clear cover included)</span>
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/90 bg-white px-4 py-3">
            <p className="text-xs font-medium text-slate-500">Shop Pickup / Delivery</p>
            <p className="mt-0.5 text-sm font-bold text-[#172033]">
              Free Pickup <span className="text-xs font-normal text-slate-500">/ ₹40 local delivery</span>
            </p>
          </div>
        </div>

        {/* Main 2-column Order Workspace */}
        <div id="order" className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Complete Order Form */}
          <form
            id="quickprint-order-form"
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 lg:col-span-7"
          >
            {/* A. CUSTOMER DETAILS */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#172033]">
                    A. Customer Details
                  </h3>
                  <p className="text-xs text-slate-500">
                    So the shop knows who is picking up the prints
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Full Name */}
                <div id="field-fullName" className="sm:col-span-2">
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-[#172033]"
                  >
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g., Aarav Sharma"
                    className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#172033] transition focus:ring-2 focus:outline-none ${
                      errors.fullName
                        ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-200'
                        : 'border-slate-200 bg-white focus:border-blue-500 focus:ring-blue-100'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div id="field-mobile">
                  <label
                    htmlFor="mobile"
                    className="block text-sm font-semibold text-[#172033]"
                  >
                    Mobile Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="mobile"
                    type="tel"
                    required
                    value={formData.mobile}
                    onChange={(e) => updateField('mobile', e.target.value)}
                    placeholder="e.g., 9876543210"
                    className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#172033] transition focus:ring-2 focus:outline-none ${
                      errors.mobile
                        ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-200'
                        : 'border-slate-200 bg-white focus:border-blue-500 focus:ring-blue-100'
                    }`}
                  />
                  {errors.mobile && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.mobile}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div id="field-email">
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-[#172033]"
                  >
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="e.g., aarav@example.com"
                    className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#172033] transition focus:ring-2 focus:outline-none ${
                      errors.email
                        ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-200'
                        : 'border-slate-200 bg-white focus:border-blue-500 focus:ring-blue-100'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* WhatsApp Number */}
                <div id="field-whatsapp" className="sm:col-span-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="whatsapp"
                      className="block text-sm font-semibold text-[#172033]"
                    >
                      WhatsApp Number{' '}
                      <span className="text-xs font-normal text-slate-400">(Optional)</span>
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-600">
                      <input
                        type="checkbox"
                        checked={sameAsMobile}
                        onChange={(e) => handleToggleSameAsMobile(e.target.checked)}
                        className="h-3.5 w-3.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      Same as mobile number
                    </label>
                  </div>
                  <input
                    id="whatsapp"
                    type="tel"
                    value={formData.whatsapp}
                    disabled={sameAsMobile}
                    onChange={(e) => updateField('whatsapp', e.target.value)}
                    placeholder="Optional WhatsApp number for quick updates"
                    className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#172033] transition focus:ring-2 focus:outline-none disabled:bg-slate-50 disabled:text-slate-500 ${
                      errors.whatsapp
                        ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-200'
                        : 'border-slate-200 bg-white focus:border-blue-500 focus:ring-blue-100'
                    }`}
                  />
                  {errors.whatsapp && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.whatsapp}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* B. PRINTING REQUIREMENTS */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                  <Printer className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#172033]">
                    B. Printing Requirements
                  </h3>
                  <p className="text-xs text-slate-500">
                    Customize paper size, colour, sides, binding, and pickup
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Printing Service */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="serviceId"
                    className="block text-sm font-semibold text-[#172033]"
                  >
                    Select Printing Service
                  </label>
                  <select
                    id="serviceId"
                    value={formData.serviceId}
                    onChange={(e) => handleServiceChange(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-[#172033] transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.id}>
                        {svc.name} — Starting {svc.priceDisplay}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Black & White / Colour */}
                <div>
                  <span className="block text-sm font-semibold text-[#172033]">
                    Colour Mode
                  </span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {[
                      { id: 'bw', label: 'Black & White' },
                      { id: 'colour', label: 'Colour' },
                    ].map((mode) => {
                      const disabled = !selectedService.supportsColorChoice
                      const isActive = selectedService.supportsColorChoice
                        ? formData.colorMode === mode.id
                        : selectedService.defaultColorMode === mode.id
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          disabled={disabled}
                          onClick={() => updateField('colorMode', mode.id)}
                          className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                            isActive
                              ? 'border-blue-600 bg-blue-50 text-blue-700'
                              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                          } disabled:cursor-not-allowed disabled:opacity-60`}
                        >
                          {mode.label}
                        </button>
                      )
                    })}
                  </div>
                  {!selectedService.supportsColorChoice && (
                    <p className="mt-1 text-[11px] text-slate-500">
                      {selectedService.name} uses full colour output.
                    </p>
                  )}
                </div>

                {/* Single-sided / Double-sided */}
                <div>
                  <span className="block text-sm font-semibold text-[#172033]">
                    Print Sides
                  </span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {[
                      { id: 'single', label: 'Single-sided' },
                      { id: 'double', label: 'Double-sided' },
                    ].map((side) => {
                      const disabled =
                        !selectedService.supportsDoubleSided && side.id === 'double'
                      const isActive = selectedService.supportsDoubleSided
                        ? formData.sided === side.id
                        : side.id === 'single'
                      return (
                        <button
                          key={side.id}
                          type="button"
                          disabled={disabled}
                          onClick={() => updateField('sided', side.id)}
                          className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                            isActive
                              ? 'border-blue-600 bg-blue-50 text-blue-700'
                              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                          } disabled:cursor-not-allowed disabled:opacity-50`}
                        >
                          {side.label}
                        </button>
                      )
                    })}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Rate: {formatCurrency(estimate.effectiveUnitPrice)}/{selectedService.unitLabel}
                  </p>
                </div>

                {/* Paper Size */}
                <div className="sm:col-span-2">
                  <span className="block text-sm font-semibold text-[#172033]">
                    Paper Size
                  </span>
                  <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {PAPER_SIZES.map((size) => {
                      const active = formData.paperSize === size.id
                      return (
                        <button
                          key={size.id}
                          type="button"
                          onClick={() => updateField('paperSize', size.id)}
                          className={`rounded-xl border px-3.5 py-2.5 text-left transition ${
                            active
                              ? 'border-blue-600 bg-blue-50/70 text-blue-800'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <div className="text-sm font-semibold">{size.label}</div>
                          <div className="text-[11px] text-slate-500">{size.dimensions}</div>
                        </button>
                      )
                    })}
                  </div>

                  {formData.paperSize === 'Custom' && (
                    <input
                      type="text"
                      value={formData.customPaperDetails}
                      onChange={(e) => updateField('customPaperDetails', e.target.value)}
                      placeholder="Enter custom dimensions (e.g., Legal, B5, or 12×18 inches)"
                      className="mt-2.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-[#172033] focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                    />
                  )}
                </div>

                {/* Number of Pages */}
                <div id="field-pages">
                  <label
                    htmlFor="pages"
                    className="block text-sm font-semibold text-[#172033]"
                  >
                    Number of Pages
                  </label>
                  <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-white">
                    <button
                      type="button"
                      aria-label="Decrease pages"
                      onClick={() =>
                        updateField('pages', Math.max(1, Number(formData.pages || 1) - 1))
                      }
                      className="px-3 py-2.5 text-slate-500 hover:text-[#172033]"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <input
                      id="pages"
                      type="number"
                      min={1}
                      value={formData.pages}
                      onChange={(e) =>
                        updateField(
                          'pages',
                          e.target.value === '' ? '' : Math.max(1, Number(e.target.value)),
                        )
                      }
                      className="w-full border-x border-slate-200 py-2.5 text-center text-sm font-semibold text-[#172033] focus:outline-none"
                    />
                    <button
                      type="button"
                      aria-label="Increase pages"
                      onClick={() =>
                        updateField('pages', Math.max(1, Number(formData.pages || 0) + 1))
                      }
                      className="px-3 py-2.5 text-slate-500 hover:text-[#172033]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  {errors.pages && (
                    <p className="mt-1 text-xs font-medium text-rose-600">{errors.pages}</p>
                  )}
                </div>

                {/* Number of Copies */}
                <div id="field-copies">
                  <label
                    htmlFor="copies"
                    className="block text-sm font-semibold text-[#172033]"
                  >
                    Number of Copies
                  </label>
                  <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-white">
                    <button
                      type="button"
                      aria-label="Decrease copies"
                      onClick={() =>
                        updateField('copies', Math.max(1, Number(formData.copies || 1) - 1))
                      }
                      className="px-3 py-2.5 text-slate-500 hover:text-[#172033]"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <input
                      id="copies"
                      type="number"
                      min={1}
                      value={formData.copies}
                      onChange={(e) =>
                        updateField(
                          'copies',
                          e.target.value === '' ? '' : Math.max(1, Number(e.target.value)),
                        )
                      }
                      className="w-full border-x border-slate-200 py-2.5 text-center text-sm font-semibold text-[#172033] focus:outline-none"
                    />
                    <button
                      type="button"
                      aria-label="Increase copies"
                      onClick={() =>
                        updateField('copies', Math.max(1, Number(formData.copies || 0) + 1))
                      }
                      className="px-3 py-2.5 text-slate-500 hover:text-[#172033]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  {errors.copies && (
                    <p className="mt-1 text-xs font-medium text-rose-600">{errors.copies}</p>
                  )}
                </div>

                {/* Binding Requirements */}
                <div>
                  <label
                    htmlFor="bindingId"
                    className="flex items-center gap-1.5 text-sm font-semibold text-[#172033]"
                  >
                    <Layers className="h-4 w-4 text-slate-400" />
                    <span>Binding Requirements</span>
                  </label>
                  <select
                    id="bindingId"
                    value={formData.bindingId}
                    onChange={(e) => updateField('bindingId', e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-[#172033] focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                  >
                    {BINDING_OPTIONS.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.label} {b.price > 0 ? `(+₹${b.price}/copy)` : '(₹0)'}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Required Completion Date */}
                <div id="field-completionDate">
                  <label
                    htmlFor="completionDate"
                    className="flex items-center gap-1.5 text-sm font-semibold text-[#172033]"
                  >
                    <Calendar className="h-4 w-4 text-slate-400" />
                    <span>Required Completion Date</span>
                  </label>
                  <input
                    id="completionDate"
                    type="date"
                    min={today}
                    value={formData.completionDate}
                    onChange={(e) => updateField('completionDate', e.target.value)}
                    className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#172033] focus:ring-2 focus:outline-none ${
                      errors.completionDate
                        ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-200'
                        : 'border-slate-200 bg-white focus:border-blue-500 focus:ring-blue-100'
                    }`}
                  />
                  {errors.completionDate && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.completionDate}
                    </p>
                  )}
                </div>

                {/* Pickup / Home Delivery */}
                <div className="sm:col-span-2">
                  <span className="block text-sm font-semibold text-[#172033]">
                    Pickup / Home Delivery
                  </span>
                  <div className="mt-1.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {DELIVERY_OPTIONS.map((option) => {
                      const active = formData.deliveryId === option.id
                      return (
                        <label
                          key={option.id}
                          className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition ${
                            active
                              ? 'border-blue-600 bg-blue-50/50'
                              : 'border-slate-200 bg-white hover:bg-slate-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="deliveryId"
                            value={option.id}
                            checked={active}
                            onChange={() => updateField('deliveryId', option.id)}
                            className="mt-0.5 h-4 w-4 text-blue-600 focus:ring-blue-500"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-[#172033]">
                                {option.label}
                              </span>
                              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-700">
                                {option.price > 0 ? `+₹${option.price}` : 'Free'}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-slate-500">
                              {option.description}
                            </p>
                          </div>
                        </label>
                      )
                    })}
                  </div>

                  {formData.deliveryId === 'delivery' && (
                    <input
                      type="text"
                      value={formData.deliveryAddress}
                      onChange={(e) => updateField('deliveryAddress', e.target.value)}
                      placeholder="Enter local delivery address / landmark (confirmed by shop)"
                      className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#172033] focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* C. FILE UPLOAD */}
            <div
              id="field-files"
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div className="mb-5 flex items-center gap-2.5 border-b border-slate-100 pb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <FileUp className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#172033]">
                    C. Upload Your Documents
                  </h3>
                  <p className="text-xs text-slate-500">
                    Attach PDF, Word, or image files up to 10 MB each
                  </p>
                </div>
              </div>

              <FileUpload
                files={uploadedFiles}
                onFilesChange={(updater) => {
                  setUploadedFiles(updater)
                  if (errors.files) {
                    setErrors((prev) => {
                      const copy = { ...prev }
                      delete copy.files
                      return copy
                    })
                  }
                }}
                errorMessage={errors.files}
                onNotify={onNotify}
              />
            </div>

            {/* D. CUSTOMER MESSAGE */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="mb-4 flex items-center gap-2.5 border-b border-slate-100 pb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-[#172033]">
                  <MessageSquareText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#172033]">
                    D. Special Instructions
                  </h3>
                  <p className="text-xs text-slate-500">
                    Optional notes about page ranges, urgent pickup, or paper stock
                  </p>
                </div>
              </div>

              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) => updateField('message', e.target.value)}
                placeholder="Tell us anything about your printing requirements. For example, page selection, urgent printing, special instructions or other details."
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#172033] transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              />
            </div>

            {/* PAYMENT SELECTION UI */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="mb-5 flex items-center gap-2.5 border-b border-slate-100 pb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                  <WalletCards className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#172033]">
                    E. Payment Options
                  </h3>
                  <p className="text-xs text-slate-500">
                    Select how you prefer to pay for your print order
                  </p>
                </div>
              </div>

              <PaymentOptions
                selectedMethod={formData.paymentMethod}
                onSelectMethod={(method) => updateField('paymentMethod', method)}
              />
            </div>
          </form>

          {/* Right Column: Sticky Dynamic Order Summary + Submit */}
          <div className="lg:col-span-5">
            <OrderSummary
              formData={formData}
              estimate={estimate}
              uploadedFilesCount={uploadedFiles.length}
              isSubmitting={isSubmitting}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
