import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Zap, Menu, X, ChevronRight } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Jobs',      to: '/jobs' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Profile',   to: '/profile' },
]

export default function Navbar() {
  const [open,      setOpen]      = useState(false)
  const [scrolled, setScrolled]  = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // close mobile menu on nav
  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-xl shadow-black/20'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center
              shadow-lg shadow-indigo-900/50 group-hover:bg-indigo-500
              transition-all duration-200 group-hover:scale-105">
              <Zap size={15} className="text-white" strokeWidth={2.5} />
            </div>
            <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              className="text-base font-bold text-slate-100 tracking-tight">
              HirePath
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ label, to }) => {
              const active = pathname.startsWith(to)
              return (
                <Link key={to} to={to}
                  className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer
                    ${active
                      ? 'text-white bg-slate-800'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                    }`}
                >
                  {label}
                  {active && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1
                      rounded-full bg-indigo-500" />
                  )}
                </Link>
              )
            })}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/auth"
              className="text-sm font-medium text-slate-400 hover:text-slate-100 transition-colors px-3 py-2 cursor-pointer">
              Sign in
            </Link>
            <Link to="/auth?mode=signup"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white
                text-sm font-semibold cursor-pointer btn-glow">
              Get Started
            </Link>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu"
            className="md:hidden p-2 rounded-xl text-slate-400 hover:text-white
              hover:bg-slate-800 transition-all cursor-pointer active:scale-95">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
        open ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-slate-900/95 backdrop-blur-md border-b border-slate-800 px-4 pb-4 pt-2">
          {NAV_LINKS.map(({ label, to }) => (
            <Link key={to} to={to}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium
                transition-all duration-150 cursor-pointer mb-1
                ${pathname.startsWith(to)
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
            >
              {label}
              <ChevronRight size={14} className="opacity-40" />
            </Link>
          ))}
          <div className="mt-3 pt-3 border-t border-slate-800 flex flex-col gap-2">
            <Link to="/auth" className="text-center py-2.5 text-sm text-slate-400 hover:text-white transition-colors cursor-pointer">
              Sign in
            </Link>
            <Link to="/auth?mode=signup"
              className="text-center py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500
                text-white text-sm font-semibold transition-colors cursor-pointer">
              Get Started Free
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
