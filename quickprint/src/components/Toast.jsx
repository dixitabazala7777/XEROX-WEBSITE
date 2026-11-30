import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'

const ICONS = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
}

const STYLES = {
  success: 'border-emerald-200 bg-white text-[#172033]',
  error: 'border-rose-200 bg-white text-[#172033]',
  info: 'border-blue-200 bg-white text-[#172033]',
}

const ICON_COLORS = {
  success: 'text-emerald-600',
  error: 'text-rose-600',
  info: 'text-blue-600',
}

export default function Toast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => {
      onDismiss()
    }, toast.duration || 3600)
    return () => clearTimeout(timer)
  }, [toast, onDismiss])

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 z-50 flex max-w-sm flex-col gap-2"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className={`pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg shadow-slate-900/10 ${
              STYLES[toast.type || 'info']
            }`}
          >
            {(() => {
              const Icon = ICONS[toast.type || 'info']
              return (
                <Icon
                  className={`mt-0.5 h-5 w-5 shrink-0 ${ICON_COLORS[toast.type || 'info']}`}
                />
              )
            })()}
            <div className="min-w-0 flex-1">
              {toast.title && (
                <p className="text-sm font-semibold text-[#172033]">{toast.title}</p>
              )}
              <p className="text-sm text-slate-600">{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Close notification"
              className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
