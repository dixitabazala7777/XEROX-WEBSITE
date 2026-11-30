// Editable business info, service catalog, pricing rules, and FAQ content.
// Update prices or shop placeholders here — all UI & calculations update automatically.

export const SHOP_INFO = {
  brandName: 'QuickPrint',
  tagline: 'Fast, crisp printing without waiting in long queues.',
  address: '[Shop No. 12, Main Market Road, Near City College, Your City - 400001]',
  mobile: '[+91 98XXX XXXXX]',
  email: '[orders@quickprint-shop.example]',
  whatsapp: '[+91 98XXX XXXXX]',
  openingHours: [
    'Mon – Sat: 8:30 AM – 9:00 PM',
    'Sunday: 10:00 AM – 4:00 PM',
  ],
  mapsEmbedPlaceholderNote:
    'Replace this placeholder with your Google Maps iframe embed URL when deploying for your shop.',
}

export const SERVICES = [
  {
    id: 'bw-xerox',
    name: 'Black & White Xerox',
    icon: 'Copy',
    description:
      'Sharp, high-contrast photocopies for notes, forms, study materials, and everyday office documents.',
    singleSidedPrice: 2,
    doubleSidedPrice: 1.5, // Configured separately per page (not assumed half-price)
    colourSinglePrice: 10,
    colourDoublePrice: 9,
    unitLabel: 'page',
    defaultColorMode: 'bw',
    supportsColorChoice: true,
    supportsDoubleSided: true,
    priceDisplay: '₹2/page',
    popular: true,
  },
  {
    id: 'colour-xerox',
    name: 'Colour Xerox',
    icon: 'Palette',
    description:
      'Vibrant, accurate colour reproduction for charts, brochures, certificates, and presentation handouts.',
    singleSidedPrice: 2,
    doubleSidedPrice: 1.5,
    colourSinglePrice: 10,
    colourDoublePrice: 9,
    unitLabel: 'page',
    defaultColorMode: 'colour',
    supportsColorChoice: true,
    supportsDoubleSided: true,
    priceDisplay: '₹10/page',
    popular: true,
  },
  {
    id: 'document-printing',
    name: 'Document Printing',
    icon: 'FileText',
    description:
      'Direct digital-to-paper laser printing from PDF, Word, or image files with clean margins and crisp text.',
    singleSidedPrice: 3,
    doubleSidedPrice: 2.5,
    colourSinglePrice: 10,
    colourDoublePrice: 9,
    unitLabel: 'page',
    defaultColorMode: 'bw',
    supportsColorChoice: true,
    supportsDoubleSided: true,
    priceDisplay: '₹3/page',
  },
  {
    id: 'photo-printing',
    name: 'Photo Printing',
    icon: 'Image',
    description:
      'High-resolution glossy and matte photo prints for passport photos, memories, and portfolio sheets.',
    singleSidedPrice: 15,
    doubleSidedPrice: 15,
    colourSinglePrice: 15,
    colourDoublePrice: 15,
    unitLabel: 'page',
    defaultColorMode: 'colour',
    supportsColorChoice: false,
    supportsDoubleSided: false,
    priceDisplay: '₹15',
  },
  {
    id: 'spiral-binding',
    name: 'Spiral Binding',
    icon: 'BookOpen',
    description:
      'Durable coil binding with clear protective front sheets and textured back covers for neat reports.',
    singleSidedPrice: 3,
    doubleSidedPrice: 2.5,
    colourSinglePrice: 10,
    colourDoublePrice: 9,
    unitLabel: 'page',
    defaultColorMode: 'bw',
    defaultBinding: 'spiral',
    supportsColorChoice: true,
    supportsDoubleSided: true,
    priceDisplay: '₹30',
  },
  {
    id: 'lamination',
    name: 'Lamination',
    icon: 'ShieldCheck',
    description:
      'Moisture-resistant glossy or matte thermal lamination to protect certificates, menus, and notices.',
    singleSidedPrice: 20,
    doubleSidedPrice: 20,
    colourSinglePrice: 20,
    colourDoublePrice: 20,
    unitLabel: 'page',
    defaultColorMode: 'colour',
    supportsColorChoice: false,
    supportsDoubleSided: false,
    priceDisplay: '₹20',
  },
  {
    id: 'resume-printing',
    name: 'Resume Printing',
    icon: 'FileBadge',
    description:
      'Executive 100–120 GSM bond paper printing so your CV stands out cleanly in interviews.',
    singleSidedPrice: 10,
    doubleSidedPrice: 8,
    colourSinglePrice: 15,
    colourDoublePrice: 13,
    unitLabel: 'page',
    defaultColorMode: 'bw',
    supportsColorChoice: true,
    supportsDoubleSided: true,
    priceDisplay: '₹10',
  },
  {
    id: 'project-printing',
    name: 'Project Printing',
    icon: 'FolderKanban',
    description:
      'Academic dissertations, thesis reports, and college submissions printed cleanly with optional binding.',
    singleSidedPrice: 5,
    doubleSidedPrice: 4,
    colourSinglePrice: 10,
    colourDoublePrice: 9,
    unitLabel: 'page',
    defaultColorMode: 'bw',
    defaultBinding: 'spiral',
    supportsColorChoice: true,
    supportsDoubleSided: true,
    priceDisplay: '₹5/page',
    popular: true,
  },
  {
    id: 'scanning',
    name: 'Scanning',
    icon: 'ScanLine',
    description:
      'High-DPI flatbed and feeder scanning to searchable PDF or JPEG formats, neatly organized by file.',
    singleSidedPrice: 5,
    doubleSidedPrice: 4,
    colourSinglePrice: 5,
    colourDoublePrice: 4,
    unitLabel: 'page',
    defaultColorMode: 'colour',
    supportsColorChoice: false,
    supportsDoubleSided: true,
    priceDisplay: '₹5/page',
  },
  {
    id: 'id-card-printing',
    name: 'ID Card Printing',
    icon: 'CreditCard',
    description:
      'Crisp PVC & laminated ID card prints for schools, offices, events, and visitor badges.',
    singleSidedPrice: 30,
    doubleSidedPrice: 45,
    colourSinglePrice: 30,
    colourDoublePrice: 45,
    unitLabel: 'page',
    defaultColorMode: 'colour',
    supportsColorChoice: false,
    supportsDoubleSided: true,
    priceDisplay: '₹30',
  },
]

export const PAPER_SIZES = [
  { id: 'A4', label: 'A4 (Standard)', multiplier: 1, dimensions: '210 × 297 mm' },
  { id: 'A3', label: 'A3 (Large Format)', multiplier: 2, dimensions: '297 × 420 mm' },
  { id: 'Custom', label: 'Custom Paper Size', multiplier: 1.5, dimensions: 'Specify in notes' },
]

export const BINDING_OPTIONS = [
  { id: 'none', label: 'No Binding', price: 0 },
  { id: 'staple', label: 'Corner Stapled', price: 5 },
  { id: 'spiral', label: 'Spiral Binding', price: 30 },
  { id: 'softcover', label: 'Soft Cover / Thermal Binding', price: 60 },
  { id: 'hardbound', label: 'Hardbound Project Binding', price: 150 },
]

export const DELIVERY_OPTIONS = [
  {
    id: 'pickup',
    label: 'Shop Pickup',
    description: 'Collect directly from the QuickPrint counter when ready.',
    price: 0,
  },
  {
    id: 'delivery',
    label: 'Home Delivery',
    description: 'Local doorstep delivery (charges confirmed by shop based on distance).',
    price: 40,
  },
]

export const PAYMENT_OPTIONS = [
  {
    id: 'upi',
    label: 'UPI',
    description: 'Pay using any UPI ID or QR app.',
    icon: 'QrCode',
    online: true,
  },
  {
    id: 'gpay',
    label: 'Google Pay',
    description: 'Fast checkout via Google Pay.',
    icon: 'Smartphone',
    online: true,
  },
  {
    id: 'phonepe',
    label: 'PhonePe',
    description: 'Quick payment with PhonePe UPI.',
    icon: 'Wallet',
    online: true,
  },
  {
    id: 'card',
    label: 'Debit/Credit Card',
    description: 'Visa, Mastercard, or RuPay cards.',
    icon: 'CreditCard',
    online: true,
  },
  {
    id: 'shop',
    label: 'Pay at Shop',
    description: 'Pay in cash or QR when you collect your prints.',
    icon: 'Store',
    online: false,
  },
]

export const FAQ_ITEMS = [
  {
    question: 'Which file formats are supported?',
    answer:
      'You can upload PDF, DOC, DOCX, JPG/JPEG, and PNG files up to 10 MB per document. For best layout accuracy on multi-page reports or resumes, we recommend exporting to PDF before uploading.',
  },
  {
    question: 'Can I upload multiple documents?',
    answer:
      'Yes! You can drag and drop or select multiple files in a single order. Each file displays its name, size, and format, and you can remove or add more files before submitting.',
  },
  {
    question: 'Can I request colour printing?',
    answer:
      'Yes. You can choose between Black & White and Colour directly inside the order form. If only specific pages need colour (for example, diagrams in a project report), mention those page numbers in the instructions box.',
  },
  {
    question: 'How will I receive my order confirmation?',
    answer:
      'In this frontend preview, submitting the form generates an instant demo order ID and confirmation summary on screen. Once backend integration is connected, confirmations can be sent via email and WhatsApp.',
  },
  {
    question: 'Can I pay at the shop?',
    answer:
      'Yes! Select "Pay at Shop" under Payment Options to settle your bill by cash or QR when collecting your printed documents. Online UPI and card payments will be available soon.',
  },
  {
    question: 'Can I request urgent printing?',
    answer:
      'Yes. Select today’s date as your Required Completion Date and mention your pickup deadline in the Special Instructions box so the shop can prioritize your queue.',
  },
  {
    question: 'Can I request home delivery?',
    answer:
      'Yes. Choose "Home Delivery" under Pickup / Home Delivery in the order form and add your local address details. Final delivery availability and charges are confirmed by the shop.',
  },
]

/**
 * Computes live estimated pricing from current form state.
 * Formula:
 *   Estimated Total = (Service Price × Pages × Copies) + Binding Charges + Delivery Charges
 * Double-sided rates are looked up explicitly from the service config rather than assumed half-price.
 */
export function calculateOrderEstimate({
  serviceId,
  colorMode,
  sided,
  paperSize,
  pages,
  copies,
  bindingId,
  deliveryId,
}) {
  const service = SERVICES.find((s) => s.id === serviceId) || SERVICES[0]
  const paper = PAPER_SIZES.find((p) => p.id === paperSize) || PAPER_SIZES[0]
  const binding = BINDING_OPTIONS.find((b) => b.id === bindingId) || BINDING_OPTIONS[0]
  const delivery = DELIVERY_OPTIONS.find((d) => d.id === deliveryId) || DELIVERY_OPTIONS[0]

  const isColour = service.supportsColorChoice ? colorMode === 'colour' : service.defaultColorMode === 'colour'
  const isDouble = service.supportsDoubleSided && sided === 'double'

  let baseRate
  if (isColour) {
    baseRate = isDouble ? service.colourDoublePrice : service.colourSinglePrice
  } else {
    baseRate = isDouble ? service.doubleSidedPrice : service.singleSidedPrice
  }

  const effectiveUnitPrice = Number((baseRate * paper.multiplier).toFixed(2))
  const safePages = Math.max(1, Number(pages) || 1)
  const safeCopies = Math.max(1, Number(copies) || 1)

  const printingCost = effectiveUnitPrice * safePages * safeCopies
  const bindingCharges = binding.price * safeCopies
  const deliveryCharges = delivery.price
  const estimatedTotal = printingCost + bindingCharges + deliveryCharges

  return {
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
  }
}

export function formatCurrency(amount) {
  const num = Number(amount) || 0
  return Number.isInteger(num) ? `₹${num}` : `₹${num.toFixed(2)}`
}
