import { createPortal } from 'react-dom'
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from 'lucide-react'
import { useToast, type ToastVariant } from '../../hooks/useToast'

const VARIANT_STYLES: Record<ToastVariant, {
  bg: string; border: string; icon: typeof CheckCircle; iconColor: string; textColor: string
}> = {
  success: {
    bg: 'bg-slate-900',
    border: 'border-emerald-500/40',
    icon: CheckCircle,
    iconColor: 'text-emerald-400',
    textColor: 'text-slate-200',
  },
  error: {
    bg: 'bg-slate-900',
    border: 'border-rose-500/40',
    icon: AlertCircle,
    iconColor: 'text-rose-400',
    textColor: 'text-slate-200',
  },
  warning: {
    bg: 'bg-slate-900',
    border: 'border-amber-500/40',
    icon: AlertTriangle,
    iconColor: 'text-amber-400',
    textColor: 'text-slate-200',
  },
  info: {
    bg: 'bg-slate-900',
    border: 'border-indigo-500/40',
    icon: Info,
    iconColor: 'text-indigo-400',
    textColor: 'text-slate-200',
  },
}

// Left-edge accent bar colour
const ACCENT: Record<ToastVariant, string> = {
  success: 'bg-emerald-500',
  error:   'bg-rose-500',
  warning: 'bg-amber-500',
  info:    'bg-indigo-500',
}

export default function ToastContainer() {
  const { toasts, dismiss } = useToast()

  return createPortal(
    <div
      aria-live="polite"
      aria-atomic="false"
      className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-2 w-80 pointer-events-none"
    >
      {toasts.map((t) => {
        const s = VARIANT_STYLES[t.variant]
        const Icon = s.icon
        return (
          <div
            key={t.id}
            role="alert"
            className={`
              pointer-events-auto flex items-start gap-3 px-4 py-3.5 rounded-2xl
              ${s.bg} ${s.border} border shadow-2xl shadow-black/40
              ${t.exiting ? 'toast-exit' : 'toast-enter'}
              relative overflow-hidden
            `}
          >
            {/* Left accent bar */}
            <div className={`absolute left-0 top-0 bottom-0 w-[3px] ${ACCENT[t.variant]} rounded-l-2xl`} />

            <Icon size={17} className={`${s.iconColor} flex-shrink-0 mt-0.5`} aria-hidden="true" />

            <p className={`flex-1 text-sm font-medium ${s.textColor} leading-snug`}>
              {t.message}
            </p>

            <button
              onClick={() => dismiss(t.id)}
              aria-label="Dismiss notification"
              className="flex-shrink-0 text-slate-600 hover:text-slate-300
                transition-colors cursor-pointer rounded-lg p-0.5
                hover:bg-slate-700/50 -mr-1 -mt-0.5"
            >
              <X size={14} />
            </button>
          </div>
        )
      })}
    </div>,
    document.body
  )
}
