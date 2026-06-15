import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Zap, Mail, Lock, User, Eye, EyeOff, ArrowLeft, GitFork, CheckCircle, Shield } from 'lucide-react'
import { Button, Input } from '../components/ui'
import { useToast } from '../hooks/useToast'

export default function AuthPage() {
  const [searchParams] = useSearchParams()
  const [mode, setMode]       = useState<'signin' | 'signup'>(searchParams.get('mode') === 'signup' ? 'signup' : 'signin')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [form, setForm]         = useState({ name: '', email: '', password: '' })
  const [errors, setErrors]     = useState<Record<string, string>>({})
  const { toast }               = useToast()

  const update = (f: string, v: string) => {
    setForm((p) => ({ ...p, [f]: v }))
    setErrors((p) => ({ ...p, [f]: '' }))
  }

  const validate = () => {
    const e: Record<string, string> = {}
    if (mode === 'signup' && !form.name.trim()) e.name = 'Full name is required'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Enter a valid email'
    if (form.password.length < 8) e.password = 'Minimum 8 characters'
    return e
  }

  const handleSubmit = async () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); toast('Please fix the errors below', 'error'); return }
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    toast(isSignup ? 'Account created! Welcome to HirePath 🎉' : 'Welcome back!', 'success')
  }

  const isSignup = mode === 'signup'

  const PERKS = [
    '50,000+ jobs from 200+ portals',
    'AI-powered resume tailoring',
    'Mock interviews with feedback',
    'Skill gap analysis & courses',
  ]

  return (
    <div className="min-h-screen flex bg-slate-950">
      {/* ── Left brand panel ── */}
      <div className="hidden lg:flex flex-col w-[480px] flex-shrink-0
        auth-panel bg-slate-900 border-r border-slate-800 px-12 py-10 relative overflow-hidden">
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)', backgroundSize: '32px 32px' }} />
        {/* Glow */}
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 left-0 w-40 h-40 bg-violet-600/8 rounded-full blur-2xl pointer-events-none" />

        {/* Logo */}
        <Link to="/" className="relative flex items-center gap-2.5 group w-fit">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center
            group-hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-900/50">
            <Zap size={17} className="text-white" strokeWidth={2.5} />
          </div>
          <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            className="text-xl font-bold text-slate-100">HirePath</span>
        </Link>

        <div className="relative mt-auto pb-12">
          <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            className="text-3xl font-extrabold text-slate-100 leading-snug">
            Your entire job search,<br />
            <span className="grad-text">in one smart place.</span>
          </h2>
          <p className="mt-4 text-sm text-slate-500 leading-relaxed max-w-xs">
            Search 50,000+ jobs across every portal, get AI-powered match scores,
            and prepare with role-specific interview coaching.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            {PERKS.map((p) => (
              <div key={p} className="flex items-center gap-3 group/perk">
                <div className="w-5 h-5 rounded-full bg-indigo-500/15 border border-indigo-500/25
                  flex items-center justify-center flex-shrink-0
                  group-hover/perk:bg-indigo-500/25 transition-colors">
                  <CheckCircle size={11} className="text-indigo-400" />
                </div>
                <span className="text-sm text-slate-500 group-hover/perk:text-slate-400 transition-colors">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right form panel ── */}
      <div className="auth-right-panel flex-1 flex flex-col justify-center items-center px-6 py-12 relative">
        {/* Subtle glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative w-full max-w-sm">
          {/* Back */}
          <div className="mb-8">
            <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-slate-600
              hover:text-slate-300 transition-colors cursor-pointer">
              <ArrowLeft size={15} /> Back to home
            </Link>
          </div>

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center">
              <Zap size={15} className="text-white" strokeWidth={2.5} />
            </div>
            <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              className="text-lg font-bold text-slate-100">HirePath</span>
          </div>

          <div>
            <h1 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              className="text-2xl font-extrabold text-slate-100">
              {isSignup ? 'Create your account' : 'Welcome back'}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              {isSignup ? 'Start your job search journey. Free forever.' : 'Sign in to continue to your dashboard.'}
            </p>
          </div>

          {/* GitHub OAuth */}
          <button className="mt-7 w-full flex items-center justify-center gap-3 px-4 py-3
            rounded-xl bg-slate-800 border border-slate-700 text-slate-300 text-sm font-medium
            hover:bg-slate-700 hover:border-slate-600 hover:text-white
            transition-all duration-150 cursor-pointer active:scale-[0.98]">
            <GitFork size={17} />
            Continue with GitHub
          </button>

          {/* Divider */}
          <div className="mt-5 flex items-center gap-3">
            <div className="flex-1 h-px bg-slate-800" />
            <span className="text-xs text-slate-700 font-medium">or continue with email</span>
            <div className="flex-1 h-px bg-slate-800" />
          </div>

          {/* Form fields */}
          <div className="mt-5 flex flex-col gap-4">
            {isSignup && (
              <Input label="Full name" placeholder="Priya Sharma"
                value={form.name} onChange={(e) => update('name', e.target.value)}
                error={errors.name} required icon={<User size={15} />} autoComplete="name" />
            )}
            <Input label="Email address" type="email" placeholder="you@example.com"
              value={form.email} onChange={(e) => update('email', e.target.value)}
              error={errors.email} required icon={<Mail size={15} />} autoComplete="email" />

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-300">
                  Password <span className="text-rose-400">*</span>
                </label>
                {!isSignup && (
                  <button className="text-xs text-indigo-400 hover:text-indigo-300 cursor-pointer transition-colors">
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                  <Lock size={15} />
                </div>
                <input type={showPass ? 'text' : 'password'}
                  placeholder={isSignup ? 'Min. 8 characters' : 'Enter password'}
                  value={form.password} onChange={(e) => update('password', e.target.value)}
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                  className={`input-dark w-full pl-10 pr-10 ${errors.password ? '!border-rose-500 !bg-rose-500/5' : ''}`}
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-600
                    hover:text-slate-300 cursor-pointer transition-colors">
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-rose-400">{errors.password}</p>}
            </div>

            {isSignup && (
              <label className="flex items-start gap-2.5 cursor-pointer group">
                <input type="checkbox" className="mt-0.5 w-4 h-4 rounded border-slate-700
                  accent-indigo-500 cursor-pointer" />
                <span className="text-xs text-slate-600 leading-relaxed group-hover:text-slate-500 transition-colors">
                  I agree to the{' '}
                  <a href="#" className="text-indigo-400 hover:text-indigo-300 font-medium">Terms of Service</a>
                  {' '}and{' '}
                  <a href="#" className="text-indigo-400 hover:text-indigo-300 font-medium">Privacy Policy</a>
                </span>
              </label>
            )}

            <Button onClick={handleSubmit} loading={loading} fullWidth size="lg"
              className="rounded-xl font-bold mt-1">
              {isSignup ? 'Create Account' : 'Sign In'}
            </Button>
          </div>

          {/* Toggle */}
          <p className="mt-6 text-center text-sm text-slate-600">
            {isSignup ? 'Already have an account? ' : "Don't have an account? "}
            <button
              onClick={() => { setMode(isSignup ? 'signin' : 'signup'); setErrors({}); setForm({ name: '', email: '', password: '' }) }}
              className="text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer transition-colors">
              {isSignup ? 'Sign in' : 'Sign up free'}
            </button>
          </p>

          {/* Security note */}
          <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-slate-700">
            <Shield size={11} /> Secured with JWT · No Supabase Auth
          </p>
        </div>
      </div>
    </div>
  )
}
