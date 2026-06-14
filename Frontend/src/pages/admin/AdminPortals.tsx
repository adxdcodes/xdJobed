import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Plus, Search, Globe, AlertCircle, CheckCircle,
  PauseCircle, Clock, Play, Pause, Trash2, Edit2,
  RefreshCw, ChevronRight, Filter, X
} from 'lucide-react'
import {
  MOCK_PORTALS, PORTAL_TYPES, FREQUENCIES,
  type PortalStatus, type PortalEndpoint
} from '../../lib/adminMockData'

// ── Helpers ──────────────────────────────────────────────────────
function fmtTime(iso: string | null) {
  if (!iso) return '—'
  return new Date(iso).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
}

const STATUS_CFG: Record<PortalStatus, { dot: string; badge: string; text: string; icon: React.ElementType }> = {
  active:  { dot: 'bg-emerald-500', badge: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400', text: 'Active',  icon: CheckCircle },
  paused:  { dot: 'bg-amber-500',   badge: 'bg-amber-500/10 border-amber-500/20 text-amber-400',       text: 'Paused',  icon: PauseCircle },
  error:   { dot: 'bg-rose-500',    badge: 'bg-rose-500/10 border-rose-500/20 text-rose-400',           text: 'Error',   icon: AlertCircle },
  pending: { dot: 'bg-slate-500',   badge: 'bg-slate-500/10 border-slate-500/20 text-slate-400',        text: 'Pending', icon: Clock },
}

const TYPE_CFG: Record<string, string> = {
  api:     'bg-indigo-500/10 text-indigo-400',
  rss:     'bg-blue-500/10 text-blue-400',
  scraper: 'bg-violet-500/10 text-violet-400',
  webhook: 'bg-emerald-500/10 text-emerald-400',
}

// ── Portal Row ────────────────────────────────────────────────────
function PortalRow({ portal, onToggle, onDelete, onRunNow }: {
  portal: PortalEndpoint
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onRunNow: (id: string) => void
}) {
  const cfg = STATUS_CFG[portal.status]
  const StatusIcon = cfg.icon

  return (
    <div className="group border-b border-slate-800 last:border-0">
      <div className="flex items-center gap-4 px-5 py-4 hover:bg-slate-800/30 transition-colors">
        {/* Status dot */}
        <div className="relative flex-shrink-0">
          <div className={`w-2.5 h-2.5 rounded-full ${cfg.dot}`} />
          {portal.status === 'active' && (
            <div className={`absolute inset-0 rounded-full ${cfg.dot} animate-ping opacity-30`} />
          )}
        </div>

        {/* Name + URL */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <Link
              to={`/admin/portals/${portal.id}`}
              className="text-sm font-semibold text-slate-200 hover:text-indigo-400 transition-colors cursor-pointer"
            >
              {portal.name}
            </Link>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${cfg.badge}`}>
              {cfg.text}
            </span>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${TYPE_CFG[portal.type] || ''}`}>
              {portal.type.toUpperCase()}
            </span>
          </div>
          <p className="text-xs text-slate-600 mt-0.5 truncate font-mono">{portal.baseUrl}</p>
        </div>

        {/* Metrics */}
        <div className="hidden lg:grid grid-cols-3 gap-6 text-right flex-shrink-0">
          <div>
            <p className="text-xs font-semibold text-slate-200">{portal.totalJobsFetched.toLocaleString()}</p>
            <p className="text-[11px] text-slate-600">total jobs</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-200">+{portal.newJobsLastRun}</p>
            <p className="text-[11px] text-slate-600">last run</p>
          </div>
          <div>
            <p className={`text-xs font-semibold ${portal.errorRate > 5 ? 'text-rose-400' : 'text-slate-200'}`}>
              {portal.errorRate}%
            </p>
            <p className="text-[11px] text-slate-600">err rate</p>
          </div>
        </div>

        {/* Last / next fetch */}
        <div className="hidden xl:block text-right flex-shrink-0 w-40">
          <p className="text-xs text-slate-400">{fmtTime(portal.lastFetched)}</p>
          <p className="text-[11px] text-slate-600">
            Next: {portal.nextFetch ? fmtTime(portal.nextFetch) : 'Paused'}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onRunNow(portal.id)}
            title="Run now"
            className="p-2 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-colors cursor-pointer"
          >
            <RefreshCw size={14} />
          </button>
          <button
            onClick={() => onToggle(portal.id)}
            title={portal.status === 'active' ? 'Pause' : 'Resume'}
            className="p-2 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 transition-colors cursor-pointer"
          >
            {portal.status === 'active' ? <Pause size={14} /> : <Play size={14} />}
          </button>
          <Link
            to={`/admin/portals/${portal.id}/edit`}
            className="p-2 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 transition-colors cursor-pointer"
            title="Edit"
          >
            <Edit2 size={14} />
          </Link>
          <button
            onClick={() => onDelete(portal.id)}
            title="Delete"
            className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Page ─────────────────────────────────────────────────────────
export default function AdminPortals() {
  const [portals, setPortals] = useState(MOCK_PORTALS)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [filterType, setFilterType] = useState<string>('all')
  const [runningId, setRunningId] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const toggleStatus = (id: string) => {
    setPortals((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === 'active' ? 'paused' : 'active' }
          : p
      )
    )
  }

  const handleDelete = (id: string) => {
    if (deleteConfirm === id) {
      setPortals((prev) => prev.filter((p) => p.id !== id))
      setDeleteConfirm(null)
    } else {
      setDeleteConfirm(id)
      setTimeout(() => setDeleteConfirm(null), 3000)
    }
  }

  const handleRunNow = (id: string) => {
    setRunningId(id)
    setTimeout(() => setRunningId(null), 2500)
  }

  const filtered = portals
    .filter((p) => filterStatus === 'all' || p.status === filterStatus)
    .filter((p) => filterType === 'all' || p.type === filterType)
    .filter((p) =>
      !search || p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.baseUrl.toLowerCase().includes(search.toLowerCase())
    )

  const counts = {
    all: portals.length,
    active: portals.filter((p) => p.status === 'active').length,
    error: portals.filter((p) => p.status === 'error').length,
    paused: portals.filter((p) => p.status === 'paused').length,
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Portal Endpoints
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage job sources — APIs, RSS feeds, scrapers, and webhooks
          </p>
        </div>
        <Link
          to="/admin/portals/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-colors cursor-pointer shadow-lg shadow-indigo-900/40"
        >
          <Plus size={16} />
          Add Portal
        </Link>
      </div>

      {/* Status tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { key: 'all', label: `All (${counts.all})` },
          { key: 'active', label: `Active (${counts.active})` },
          { key: 'error', label: `Error (${counts.error})` },
          { key: 'paused', label: `Paused (${counts.paused})` },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilterStatus(key)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
              filterStatus === key
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Main card */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-800 flex-wrap">
          {/* Search */}
          <div className="relative flex-1 min-w-48">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search portals..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer">
                <X size={13} />
              </button>
            )}
          </div>

          {/* Type filter */}
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-slate-500" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-sm text-slate-300 rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              <option value="all">All types</option>
              {PORTAL_TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>

          <p className="text-xs text-slate-600 ml-auto">
            {filtered.length} of {portals.length} portals
          </p>
        </div>

        {/* Table header */}
        <div className="hidden lg:grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 items-center px-5 py-2.5 border-b border-slate-800 bg-slate-800/30">
          <div className="w-2.5" />
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Portal</p>
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide text-right w-52">Metrics</p>
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide text-right w-40">Schedule</p>
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide w-28 text-right">Actions</p>
        </div>

        {/* Rows */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <Globe size={32} className="mx-auto text-slate-700 mb-3" />
            <p className="text-sm text-slate-500">No portals match your filters</p>
            <button
              onClick={() => { setSearch(''); setFilterStatus('all'); setFilterType('all') }}
              className="mt-2 text-xs text-indigo-400 hover:text-indigo-300 cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        ) : (
          filtered.map((portal) => (
            <div key={portal.id} className="relative">
              {runningId === portal.id && (
                <div className="absolute inset-0 bg-emerald-500/5 border-l-2 border-emerald-500 z-10 flex items-center justify-end px-5 pointer-events-none">
                  <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold bg-slate-900 px-3 py-1.5 rounded-lg border border-emerald-500/30">
                    <RefreshCw size={12} className="animate-spin" />
                    Running fetch...
                  </div>
                </div>
              )}
              {deleteConfirm === portal.id && (
                <div className="absolute inset-0 bg-rose-500/10 border-l-2 border-rose-500 z-10 flex items-center justify-between px-5">
                  <p className="text-sm text-rose-400 font-medium">Click delete again to confirm</p>
                  <button onClick={() => setDeleteConfirm(null)} className="text-xs text-slate-400 hover:text-white cursor-pointer">
                    Cancel
                  </button>
                </div>
              )}
              <PortalRow
                portal={portal}
                onToggle={toggleStatus}
                onDelete={handleDelete}
                onRunNow={handleRunNow}
              />
            </div>
          ))
        )}

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-slate-800 bg-slate-800/20">
          <p className="text-xs text-slate-600">
            {portals.reduce((s, p) => s + p.totalJobsFetched, 0).toLocaleString()} total jobs fetched across all portals
          </p>
          <Link
            to="/admin/portals/new"
            className="text-xs text-indigo-400 hover:text-indigo-300 cursor-pointer flex items-center gap-1"
          >
            <Plus size={11} /> Add new portal
          </Link>
        </div>
      </div>
    </div>
  )
}
