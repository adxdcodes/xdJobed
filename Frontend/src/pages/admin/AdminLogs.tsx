import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ScrollText, Search, Filter, X, ChevronDown,
  CheckCircle, AlertCircle, AlertTriangle, Info,
  RefreshCw, ExternalLink, Clock
} from 'lucide-react'
import { MOCK_LOGS, MOCK_PORTALS, type FetchLog } from '../../lib/adminMockData'

// ── Helpers ──────────────────────────────────────────────────────
function fmtTime(iso: string | null) {
  if (!iso) return '—'
  return new Date(iso).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit',
  })
}

function fmtDuration(ms: number) {
  return ms < 1000 ? `${ms}ms` : `${(ms / 1000).toFixed(1)}s`
}

const LOG_CFG = {
  success: {
    row:   'hover:bg-emerald-500/5',
    badge: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
    dot:   'bg-emerald-500',
    icon:  CheckCircle,
  },
  warning: {
    row:   'hover:bg-amber-500/5',
    badge: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
    dot:   'bg-amber-500',
    icon:  AlertTriangle,
  },
  error: {
    row:   'hover:bg-rose-500/5 bg-rose-500/3',
    badge: 'bg-rose-500/10 border-rose-500/20 text-rose-400',
    dot:   'bg-rose-500',
    icon:  AlertCircle,
  },
  info: {
    row:   'hover:bg-blue-500/5',
    badge: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    dot:   'bg-blue-500',
    icon:  Info,
  },
}

// ── Log Row ───────────────────────────────────────────────────────
function LogRow({ log }: { log: FetchLog }) {
  const [expanded, setExpanded] = useState(false)
  const cfg = LOG_CFG[log.status]
  const StatusIcon = cfg.icon

  return (
    <>
      <tr
        onClick={() => setExpanded(!expanded)}
        className={`border-b border-slate-800 transition-colors cursor-pointer ${cfg.row}`}
      >
        {/* Status */}
        <td className="px-5 py-3.5">
          <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border ${cfg.badge}`}>
            <StatusIcon size={11} />
            {log.status.toUpperCase()}
          </span>
        </td>

        {/* Portal */}
        <td className="px-3 py-3.5">
          <Link
            to={`/admin/portals/${log.portalId}`}
            onClick={(e) => e.stopPropagation()}
            className="text-sm font-medium text-slate-300 hover:text-indigo-400 transition-colors cursor-pointer"
          >
            {log.portalName}
          </Link>
        </td>

        {/* Started at */}
        <td className="px-3 py-3.5 hidden sm:table-cell">
          <span className="text-xs text-slate-500 font-mono">{fmtTime(log.startedAt)}</span>
        </td>

        {/* Duration */}
        <td className="px-3 py-3.5 hidden md:table-cell">
          <span className="text-xs text-slate-400">{fmtDuration(log.durationMs)}</span>
        </td>

        {/* Jobs */}
        <td className="px-3 py-3.5 hidden lg:table-cell">
          <div className="flex items-center gap-3 text-xs">
            <span className="text-slate-400">{log.jobsFetched} fetched</span>
            <span className="text-emerald-400 font-semibold">+{log.jobsAdded}</span>
            <span className="text-slate-600">{log.jobsDuplicate} dup</span>
          </div>
        </td>

        {/* Expand toggle */}
        <td className="px-5 py-3.5 text-right">
          <ChevronDown
            size={14}
            className={`text-slate-600 inline transition-transform duration-150 ${expanded ? 'rotate-180' : ''}`}
          />
        </td>
      </tr>

      {/* Expanded row */}
      {expanded && (
        <tr className="border-b border-slate-800">
          <td colSpan={6} className="px-5 py-4 bg-slate-800/30">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-3">
              {[
                { label: 'Fetched',  val: log.jobsFetched,  color: 'text-slate-200' },
                { label: 'Added',    val: log.jobsAdded,    color: 'text-emerald-400' },
                { label: 'Dupes',    val: log.jobsDuplicate, color: 'text-slate-500' },
                { label: 'Rejected', val: log.jobsRejected, color: 'text-rose-400' },
              ].map(({ label, val, color }) => (
                <div key={label} className="bg-slate-800 rounded-xl px-4 py-2.5">
                  <p className={`text-lg font-bold ${color}`}>{val}</p>
                  <p className="text-[11px] text-slate-600">{label}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-600">Started: </span>
                <span className="text-slate-400 font-mono">{fmtTime(log.startedAt)}</span>
              </div>
              <div>
                <span className="text-slate-600">Completed: </span>
                <span className="text-slate-400 font-mono">{fmtTime(log.completedAt)}</span>
              </div>
              <div>
                <span className="text-slate-600">Duration: </span>
                <span className="text-slate-400">{fmtDuration(log.durationMs)}</span>
              </div>
            </div>

            {log.errorMessage && (
              <div className={`mt-3 p-3 rounded-xl border ${log.status === 'error' ? 'bg-rose-500/10 border-rose-500/20' : 'bg-amber-500/10 border-amber-500/20'}`}>
                <p className={`text-xs font-semibold mb-1 ${log.status === 'error' ? 'text-rose-400' : 'text-amber-400'}`}>
                  {log.status === 'error' ? 'Error Message' : 'Warning'}
                </p>
                <p className={`text-xs font-mono leading-relaxed ${log.status === 'error' ? 'text-rose-300/80' : 'text-amber-300/80'}`}>
                  {log.errorMessage}
                </p>
              </div>
            )}

            <div className="mt-3 flex items-center gap-3">
              <Link
                to={`/admin/portals/${log.portalId}`}
                className="text-xs text-indigo-400 hover:text-indigo-300 cursor-pointer flex items-center gap-1"
              >
                View portal <ExternalLink size={11} />
              </Link>
              {(log.status === 'error') && (
                <button className="text-xs text-emerald-400 hover:text-emerald-300 cursor-pointer flex items-center gap-1">
                  <RefreshCw size={11} /> Re-run fetch
                </button>
              )}
            </div>
          </td>
        </tr>
      )}
    </>
  )
}

// ── Page ─────────────────────────────────────────────────────────
export default function AdminLogs() {
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPortal, setFilterPortal] = useState('all')
  const [autoRefresh, setAutoRefresh] = useState(false)

  const counts = {
    all:     MOCK_LOGS.length,
    success: MOCK_LOGS.filter((l) => l.status === 'success').length,
    warning: MOCK_LOGS.filter((l) => l.status === 'warning').length,
    error:   MOCK_LOGS.filter((l) => l.status === 'error').length,
  }

  const filtered = useMemo(() => {
    return MOCK_LOGS
      .filter((l) => filterStatus === 'all' || l.status === filterStatus)
      .filter((l) => filterPortal === 'all' || l.portalId === filterPortal)
      .filter((l) => !search || l.portalName.toLowerCase().includes(search.toLowerCase()) || l.errorMessage?.toLowerCase().includes(search.toLowerCase()))
  }, [search, filterStatus, filterPortal])

  const totalJobsAdded = filtered.reduce((s, l) => s + l.jobsAdded, 0)
  const totalFetched   = filtered.reduce((s, l) => s + l.jobsFetched, 0)

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Fetch Logs
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Full history of portal fetch runs — click any row to expand
          </p>
        </div>

        <button
          onClick={() => setAutoRefresh(!autoRefresh)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
            autoRefresh
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
              : 'border-slate-700 bg-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <RefreshCw size={14} className={autoRefresh ? 'animate-spin' : ''} />
          {autoRefresh ? 'Live' : 'Auto Refresh'}
        </button>
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Runs',   val: counts.all,     color: 'text-slate-200',   bg: 'bg-slate-800' },
          { label: 'Successful',   val: counts.success, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border border-emerald-500/20' },
          { label: 'Warnings',     val: counts.warning, color: 'text-amber-400',   bg: 'bg-amber-500/10 border border-amber-500/20' },
          { label: 'Errors',       val: counts.error,   color: 'text-rose-400',    bg: 'bg-rose-500/10 border border-rose-500/20' },
        ].map(({ label, val, color, bg }) => (
          <div key={label} className={`${bg} rounded-xl px-4 py-3 flex items-center justify-between`}>
            <p className="text-xs text-slate-500">{label}</p>
            <p className={`text-xl font-extrabold ${color}`} style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              {val}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-800 flex-wrap">
          {/* Status tabs */}
          <div className="flex gap-1.5">
            {[
              { key: 'all',     label: 'All' },
              { key: 'success', label: 'Success' },
              { key: 'warning', label: 'Warnings' },
              { key: 'error',   label: 'Errors' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilterStatus(key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  filterStatus === key
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Portal filter */}
          <select
            value={filterPortal}
            onChange={(e) => setFilterPortal(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-xs text-slate-300 rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="all">All portals</option>
            {MOCK_PORTALS.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          {/* Search */}
          <div className="relative flex-1 min-w-40">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search logs..."
              className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-300 cursor-pointer">
                <X size={12} />
              </button>
            )}
          </div>

          <p className="text-xs text-slate-600 ml-auto">
            {filtered.length} runs · +{totalJobsAdded.toLocaleString()} jobs added
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800">
                {['Status', 'Portal', 'Started At', 'Duration', 'Jobs', ''].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-20 text-center">
                    <ScrollText size={32} className="mx-auto text-slate-700 mb-3" />
                    <p className="text-sm text-slate-600">No logs match your filters</p>
                  </td>
                </tr>
              ) : (
                filtered.map((log) => <LogRow key={log.id} log={log} />)
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-800 flex items-center justify-between">
          <p className="text-xs text-slate-600">
            Showing {filtered.length} logs · {totalFetched.toLocaleString()} total jobs fetched
          </p>
          <div className="flex items-center gap-1.5 text-xs text-slate-600">
            <Clock size={11} />
            Last updated just now
          </div>
        </div>
      </div>
    </div>
  )
}
