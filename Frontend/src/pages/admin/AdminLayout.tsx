import { useState } from 'react'
import { Link, useLocation, Outlet, Navigate } from 'react-router-dom'
import {
  Zap, LayoutDashboard, Globe, ScrollText, Users,
  Settings, ChevronRight, Menu, X, LogOut,
  Bell, Shield, ChevronDown
} from 'lucide-react'

const NAV = [
  {
    section: 'Overview',
    items: [
      { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, exact: true },
    ],
  },
  {
    section: 'Job Aggregation',
    items: [
      { label: 'Portal Endpoints', to: '/admin/portals', icon: Globe },
      { label: 'Fetch Logs', to: '/admin/logs', icon: ScrollText },
    ],
  },
  {
    section: 'Management',
    items: [
      { label: 'Users', to: '/admin/users', icon: Users },
      { label: 'Settings', to: '/admin/settings', icon: Settings },
    ],
  },
]

// Simple admin guard — replace with real JWT role check
const isAdmin = true

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { pathname } = useLocation()

  if (!isAdmin) return <Navigate to="/auth" replace />

  const isActive = (to: string, exact?: boolean) =>
    exact ? pathname === to : pathname.startsWith(to)

  return (
    <div className="min-h-screen bg-slate-950 flex" data-theme="dark">
      {/* ── Sidebar ──────────────────────────────────── */}
      <>
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/60 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <aside
          className={`
            fixed top-0 left-0 z-30 h-full w-64 bg-slate-900 border-r border-slate-800
            flex flex-col transition-transform duration-200
            lg:translate-x-0 lg:static lg:z-auto
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          `}
        >
          {/* Logo */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                <Zap size={15} className="text-white" strokeWidth={2.5} />
              </div>
              <div>
                <span
                  style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                  className="text-white font-bold text-sm"
                >
                  HirePath
                </span>
                <span className="ml-1.5 px-1.5 py-0.5 rounded text-[9px] font-bold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                  ADMIN
                </span>
              </div>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-slate-400 hover:text-white cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Nav */}
          <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
            {NAV.map(({ section, items }) => (
              <div key={section}>
                <p className="px-3 mb-1.5 text-[10px] font-semibold text-slate-500 uppercase tracking-widest">
                  {section}
                </p>
                <div className="space-y-0.5">
                  {items.map(({ label, to, icon: Icon, exact }) => {
                    const active = isActive(to, exact)
                    return (
                      <Link
                        key={to}
                        to={to}
                        onClick={() => setSidebarOpen(false)}
                        className={`
                          flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                          transition-all duration-150 cursor-pointer
                          ${active
                            ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-900'
                            : 'text-slate-400 hover:text-white hover:bg-slate-800'
                          }
                        `}
                      >
                        <Icon size={16} />
                        {label}
                        {active && <ChevronRight size={13} className="ml-auto opacity-60" />}
                      </Link>
                    )
                  })}
                </div>
              </div>
            ))}
          </nav>

          {/* Bottom: user info */}
          <div className="px-3 pb-4 pt-3 border-t border-slate-800">
            <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-800/60">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                A
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white truncate">Admin User</p>
                <p className="text-[10px] text-slate-500 truncate">admin@hirepath.com</p>
              </div>
              <button className="text-slate-500 hover:text-white cursor-pointer transition-colors">
                <LogOut size={14} />
              </button>
            </div>
          </div>
        </aside>
      </>

      {/* ── Main Content ─────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-slate-900 border-b border-slate-800 px-5 py-3 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-slate-400 hover:text-white cursor-pointer p-1"
            >
              <Menu size={20} />
            </button>
            {/* Breadcrumb */}
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500">
              <Shield size={12} className="text-indigo-400" />
              <span className="text-slate-400">Admin</span>
              {pathname !== '/admin' && (
                <>
                  <ChevronRight size={11} />
                  <span className="text-slate-300 font-medium capitalize">
                    {pathname.split('/admin/')[1]?.replace('-', ' ') || ''}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Alert bell */}
            <button className="relative p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer transition-colors">
              <Bell size={17} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
            </button>

            {/* View site link */}
            <Link
              to="/"
              className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 hover:text-white px-3 py-1.5 rounded-lg border border-slate-700 hover:border-slate-600 transition-all cursor-pointer"
            >
              View Site
              <ChevronRight size={11} />
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto bg-slate-950 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
