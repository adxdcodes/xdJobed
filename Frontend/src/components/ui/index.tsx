import { type ReactNode } from 'react'

// ── Badge ──────────────────────────────────────────────────────
type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'error' | 'purple'
interface BadgeProps { children: ReactNode; variant?: BadgeVariant; className?: string }

const BADGE: Record<BadgeVariant, string> = {
  default: 'bg-slate-800 text-slate-400 border border-slate-700',
  primary: 'bg-indigo-500/15 text-indigo-400 border border-indigo-500/25',
  success: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25',
  warning: 'bg-amber-500/15 text-amber-400 border border-amber-500/25',
  error:   'bg-rose-500/15 text-rose-400 border border-rose-500/25',
  purple:  'bg-violet-500/15 text-violet-400 border border-violet-500/25',
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${BADGE[variant]} ${className}`}>
      {children}
    </span>
  )
}

// ── Button ─────────────────────────────────────────────────────
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize    = 'sm' | 'md' | 'lg'

interface ButtonProps {
  children: ReactNode; variant?: ButtonVariant; size?: ButtonSize
  onClick?: () => void; disabled?: boolean; loading?: boolean
  className?: string; type?: 'button' | 'submit' | 'reset'; fullWidth?: boolean
}

const BTN_V: Record<ButtonVariant, string> = {
  primary:   'bg-indigo-600 hover:bg-indigo-500 text-white btn-glow',
  secondary: 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-600',
  ghost:     'bg-transparent hover:bg-slate-800 text-slate-400 hover:text-slate-100',
  danger:    'bg-rose-600 hover:bg-rose-500 text-white',
}
const BTN_S: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs rounded-lg',
  md: 'px-4 py-2.5 text-sm rounded-xl',
  lg: 'px-6 py-3 text-base rounded-xl',
}

export function Button({ children, variant = 'primary', size = 'md', onClick, disabled,
  loading, className = '', type = 'button', fullWidth }: ButtonProps) {
  return (
    <button type={type} onClick={onClick} disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 font-semibold cursor-pointer
        transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed
        ${BTN_V[variant]} ${BTN_S[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
        </svg>
      )}
      {children}
    </button>
  )
}

// ── Card ───────────────────────────────────────────────────────
interface CardProps { children: ReactNode; className?: string; hover?: boolean; onClick?: () => void }

export function Card({ children, className = '', hover, onClick }: CardProps) {
  return (
    <div onClick={onClick}
      className={`bg-slate-900 rounded-2xl border border-slate-800
        ${hover ? 'card-hover cursor-pointer' : ''}
        ${className}`}
    >
      {children}
    </div>
  )
}

// ── Input ──────────────────────────────────────────────────────
interface InputProps {
  label?: string; type?: string; placeholder?: string; value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  error?: string; helper?: string; required?: boolean
  icon?: ReactNode; className?: string; name?: string; autoComplete?: string
}

export function Input({ label, type = 'text', placeholder, value, onChange, error,
  helper, required, icon, className = '', name, autoComplete }: InputProps) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-slate-300">
          {label}{required && <span className="text-rose-400 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">{icon}</div>}
        <input type={type} name={name} placeholder={placeholder} value={value}
          onChange={onChange} required={required} autoComplete={autoComplete}
          className={`input-dark w-full ${icon ? 'pl-10' : ''} ${error ? '!border-rose-500 !bg-rose-500/5' : ''}`}
        />
      </div>
      {helper && !error && <p className="text-xs text-slate-600">{helper}</p>}
      {error && <p className="text-xs text-rose-400">{error}</p>}
    </div>
  )
}

// ── Textarea ───────────────────────────────────────────────────
interface TextareaProps {
  label?: string; placeholder?: string; value?: string
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  rows?: number; required?: boolean; className?: string; name?: string
}

export function Textarea({ label, placeholder, value, onChange, rows = 4,
  required, className = '', name }: TextareaProps) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-slate-300">
          {label}{required && <span className="text-rose-400 ml-1">*</span>}
        </label>
      )}
      <textarea name={name} placeholder={placeholder} value={value} onChange={onChange}
        rows={rows}
        className="input-dark w-full resize-none"
      />
    </div>
  )
}

// ── Select ─────────────────────────────────────────────────────
interface SelectProps {
  label?: string; value?: string; name?: string; required?: boolean
  className?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void
  children: ReactNode
}

export function Select({ label, value, onChange, required, className = '', children, name }: SelectProps) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-slate-300">
          {label}{required && <span className="text-rose-400 ml-1">*</span>}
        </label>
      )}
      <select name={name} value={value} onChange={onChange}
        className="input-dark w-full cursor-pointer"
      >
        {children}
      </select>
    </div>
  )
}
