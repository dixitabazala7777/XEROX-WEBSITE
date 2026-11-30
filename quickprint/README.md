# QuickPrint — Xerox & Printing Shop Frontend

Modern, responsive frontend website for **QuickPrint**, a Xerox and document printing shop built with React, Vite, Tailwind CSS, Framer Motion, React Router DOM, and Lucide Icons.

> **Frontend Only:** This phase implements the complete interactive frontend, live pricing calculator, document upload preview, form validation, and demo order confirmation. No backend APIs, file uploads to cloud storage, emails, or real payment processing are executed.

## Tech Stack

- React.js (JSX)
- Vite
- Tailwind CSS (`@tailwindcss/vite`)
- React Router DOM
- Framer Motion
- Lucide React Icons

## Getting Started

```bash
cd quickprint
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Easy Customization

All business placeholders, service descriptions, single/double-sided per-page rates, binding options, delivery charges, and FAQ entries live in `src/data/services.js`:

- `SHOP_INFO` — Shop address, mobile, email, WhatsApp, opening hours, and Google Maps embed placeholder note.
- `SERVICES` — Service catalog with separate `singleSidedPrice`, `doubleSidedPrice`, `colourSinglePrice`, and `colourDoublePrice` fields.
- `PAPER_SIZES`, `BINDING_OPTIONS`, `DELIVERY_OPTIONS`, `PAYMENT_OPTIONS` — Order configuration and pricing options.
- `FAQ_ITEMS` — Accordion questions and answers.

## Future Backend Integration Hooks

- Replace the simulated progress bar in `src/components/FileUpload.jsx` with signed multipart uploads (e.g., S3 / Cloudinary).
- Submit `orderPayload` in `src/components/OrderForm.jsx` to a REST API endpoint instead of `sessionStorage`.
- Wire `UPI`, `Google Pay`, `PhonePe`, and `Debit/Credit Card` in `src/components/PaymentOptions.jsx` to Razorpay Checkout once backend order creation is ready.
