import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Edit2, RefreshCw, Pause, Play, Trash2,
  CheckCircle, AlertCircle, PauseCircle, Clock,
  Globe, Key, Zap, BarChart2, ChevronRight,
  Loader2, ExternalLink, Activity, Calendar
} from 'lucide-react'
import {
  MOCK_PORTALS, MOCK_LOGS,
  type PortalStatus
} from '../../lib/adminMockData'

// ── Helpers ──────────────────────────────────────────────────────
function fmtTime(iso: string | null) {
  if (!iso) return '—'
  return new Date(iso).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

function fmtDuration(ms: number) {
  return ms < 1000 ? `${ms}ms` : `${(ms / 1000).toFixed(1)}s`
}

const STATUS_CFG: Record<PortalStatus, { label: string; dot: string; badge: string; icon: React.ElementType }> = {
  active:  { label: 'Active',  dot: 'bg-emerald-500', badge: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400', icon: CheckCircle },
  paused:  { label: 'Paused',  dot: 'bg-amber-500',   badge: 'bg-amber-500/10 border-amber-500/20 text-amber-400',       icon: PauseCircle },
  error:   { label: 'Error',   dot: 'bg-rose-500',     badge: 'bg-rose-500/10 border-rose-500/20 text-rose-400',         icon: AlertCircle },
  pending: { label: 'Pending', dot: 'bg-slate-500',    badge: 'bg-slate-500/10 border-slate-500/20 text-slate-400',      icon: Clock },
}

const LOG_CFG = {
  success: { dot: 'bg-emerald-500', text: 'text-emerald-400', badge: 'bg-emerald-500/10 border-emerald-500/20' },
  warning: { dot: 'bg-amber-500',   text: 'text-amber-400',   badge: 'bg-amber-500/10 border-amber-500/20' },
  error:   { dot: 'bg-rose-500',    text: 'text-rose-400',    badge: 'bg-rose-500/10 border-rose-500/20' },
  info:    { dot: 'bg-blue-500',    text: 'text-blue-400',    badge: 'bg-blue-500/10 border-blue-500/20' },
}

function InfoRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5 border-b border-slate-800 last:border-0">
      <span className="text-xs text-slate-500 flex-shrink-0">{label}</span>
      <span className={`text-xs text-right text-slate-300 ${mono ? 'font-mono break-all' : 'font-medium'}`}>{value}</span>
    </div>
  )
}

// ── Page ─────────────────────────────────────────────────────────
export default function AdminPortalDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const portal = MOCK_PORTALS.find((p) => p.id === id)
  const [running, setRunning] = useState(false)
  const [status, setStatus] = useState(portal?.status || 'active')

  if (!portal) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3">
        <AlertCircle size={36} className="text-slate-700" />
        <p className="text-slate-500 text-sm">Portal not found</p>
        <Link to="/admin/portals" className="text-indigo-400 text-xs hover:text-indigo-300 cursor-pointer">
          Back to portals
        </Link>
      </div>
    )
  }

  const logs = MOCK_LOGS.filter((l) => l.portalId === portal.id)
  const cfg = STATUS_CFG[status as PortalStatus]
  const StatusIcon = cfg.icon

  const handleRunNow = async () => {
    setRunning(true)
    await new Promise((r) => setTimeout(r, 2500))
    setRunning(false)
  }

  const togglePause = () => {
    setStatus((s) => s === 'active' ? 'paused' : 'active')
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start gap-3">
        <Link to="/admin/portals" className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer mt-0.5">
          <ArrowLeft size={18} />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 text-xs text-slate-600 mb-1.5">
            <Link to="/admin/portals" className="hover:text-slate-400 cursor-pointer">Portals</Link>
            <ChevronRight size={11} />
            <span className="text-slate-400 truncate">{portal.name}</span>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-xl font-extrabold text-white" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              {portal.name}
            </h1>
            <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${cfg.badge}`}>
              <div className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
              {cfg.label}
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-500 uppercase tracking-wide">
              {portal.type}
            </span>
          </div>
          <p className="text-xs text-slate-600 font-mono mt-1 truncate">{portal.baseUrl}</p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={handleRunNow}
            disabled={running || status === 'paused'}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-700 bg-slate-800 text-sm font-medium text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-all cursor-pointer disabled:opacity-40"
          >
            {running ? <Loader2 size={14} className="animate-spin text-emerald-400" /> : <RefreshCw size={14} />}
            {running ? 'Running...' : 'Run Now'}
          </button>
          <button
            onClick={togglePause}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-700 bg-slate-800 text-sm font-medium text-slate-300 hover:text-amber-400 hover:border-amber-500/40 transition-all cursor-pointer"
          >
            {status === 'active' ? <Pause size={14} /> : <Play size={14} />}
            {status === 'active' ? 'Pause' : 'Resume'}
          </button>
          <Link
            to={`/admin/portals/${portal.id}/edit`}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-all cursor-pointer"
          >
            <Edit2 size={14} /> Edit
          </Link>
        </div>
      </div>

      {/* Running banner */}
      {running && (
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
          <Loader2 size={16} className="text-emerald-400 animate-spin flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-emerald-400">Fetch in progress...</p>
            <p className="text-xs text-emerald-400/60 mt-0.5">Fetching jobs from {portal.baseUrl}</p>
          </div>
        </div>
      )}

      {/* Error banner */}
      {status === 'error' && portal.notes && (
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20">
          <AlertCircle size={16} className="text-rose-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-rose-400">Last fetch failed</p>
            <p className="text-xs text-rose-400/70 mt-0.5">{portal.notes}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ── Left: Stats + Config ────────────── */}
        <div className="space-y-5 lg:col-span-1">

          {/* Stats */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <BarChart2 size={15} className="text-indigo-400" />
              <h2 className="text-sm font-bold text-white" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Stats</h2>
            </div>
            {[
              { label: 'Total Jobs Fetched', value: portal.totalJobsFetched.toLocaleString() },
              { label: 'New Jobs Last Run',  value: `+${portal.newJobsLastRun}` },
              { label: 'Error Rate',         value: `${portal.errorRate}%` },
              { label: 'Avg Response Time',  value: `${portal.avgResponseMs}ms` },
            ].map(({ label, value }) => (
              <InfoRow key={label} label={label} value={value} />
            ))}
          </div>

          {/* Schedule */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <Calendar size={15} className="text-indigo-400" />
              <h2 className="text-sm font-bold text-white" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Schedule</h2>
            </div>
            {[
              { label: 'Frequency',   value: portal.frequency.replace('_', ' ') },
              { label: 'Last Fetched', value: fmtTime(portal.lastFetched) },
              { label: 'Next Fetch',  value: portal.nextFetch ? fmtTime(portal.nextFetch) : 'Paused' },
            ].map(({ label, value }) => (
              <InfoRow key={label} label={label} value={value} />
            ))}
          </div>

          {/* Auth */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <Key size={15} className="text-indigo-400" />
              <h2 className="text-sm font-bold text-white" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Authentication</h2>
            </div>
            <InfoRow label="Method" value={portal.authMethod.replace('_', ' ').toUpperCase()} />
            {portal.apiKey && <InfoRow label="API Key" value="•••••••••••••• (hidden)" mono />}
            {Object.entries(portal.headers || {}).map(([k, v]) => (
              <InfoRow key={k} label={k} value={String(v)} mono />
            ))}
          </div>

          {/* Coverage */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Globe size={15} className="text-indigo-400" />
              <h2 className="text-sm font-bold text-white" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Coverage</h2>
            </div>
            <p className="text-xs text-slate-600 mb-1.5">Categories</p>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {portal.tags.map((t) => (
                <span key={t} className="px-2 py-0.5 rounded-lg bg-violet-500/10 text-violet-400 text-xs border border-violet-500/20">{t}</span>
              ))}
            </div>
            <p className="text-xs text-slate-600 mb-1.5">Locations</p>
            <div className="flex flex-wrap gap-1.5">
              {portal.locations.map((l) => (
                <span key={l} className="px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs border border-emerald-500/20">{l}</span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right: Field Mapping + Logs ─────── */}
        <div className="space-y-5 lg:col-span-2">

          {/* Field mapping */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Zap size={15} className="text-indigo-400" />
                <h2 className="text-sm font-bold text-white" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Field Mapping</h2>
              </div>
              <Link to={`/admin/portals/${portal.id}/edit`} className="text-xs text-slate-500 hover:text-indigo-400 cursor-pointer flex items-center gap-1">
                Edit <ChevronRight size={11} />
              </Link>
            </div>
            <div className="p-5">
              {Object.keys(portal.fieldMapping).length === 0 ? (
                <p className="text-xs text-slate-600 text-center py-4">No field mappings configured — using auto-detection</p>
              ) : (
                <div className="space-y-2">
                  <div className="grid grid-cols-[1fr_auto_1fr] gap-3 text-[11px] font-semibold text-slate-600 uppercase tracking-wide px-2 mb-2">
                    <span>Their Field</span><span />
                    <span>Our Field</span>
                  </div>
                  {Object.entries(portal.fieldMapping).map(([from, to]) => (
                    <div key={from} className="grid grid-cols-[1fr_auto_1fr] gap-3 items-center">
                      <div className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-700">
                        <code className="text-xs text-amber-300">{from}</code>
                      </div>
                      <ChevronRight size={13} className="text-slate-600" />
                      <div className="px-3 py-2 rounded-lg bg-slate-800 border border-indigo-500/30">
                        <code className="text-xs text-indigo-300">{to}</code>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Ingestion filters */}
          {(portal.filters.keywords?.length || portal.filters.excludeKeywords?.length || portal.filters.jobTypes?.length) ? (
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5">
              <h2 className="text-sm font-bold text-white mb-4" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Ingestion Filters</h2>
              {portal.filters.jobTypes && (
                <div className="mb-3">
                  <p className="text-xs text-slate-600 mb-1.5">Job Types</p>
                  <div className="flex flex-wrap gap-1.5">
                    {portal.filters.jobTypes.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded-lg bg-indigo-500/10 text-indigo-400 text-xs">{t}</span>
                    ))}
                  </div>
                </div>
              )}
              {portal.filters.keywords && (
                <div className="mb-3">
                  <p className="text-xs text-slate-600 mb-1.5">Include Keywords</p>
                  <div className="flex flex-wrap gap-1.5">
                    {portal.filters.keywords.map((k) => (
                      <span key={k} className="px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs">{k}</span>
                    ))}
                  </div>
                </div>
              )}
              {portal.filters.excludeKeywords && (
                <div>
                  <p className="text-xs text-slate-600 mb-1.5">Exclude Keywords</p>
                  <div className="flex flex-wrap gap-1.5">
                    {portal.filters.excludeKeywords.map((k) => (
                      <span key={k} className="px-2 py-0.5 rounded-lg bg-rose-500/10 text-rose-400 text-xs">{k}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : null}

          {/* Recent runs */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Activity size={15} className="text-indigo-400" />
                <h2 className="text-sm font-bold text-white" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Recent Fetch Runs</h2>
              </div>
              <Link to="/admin/logs" className="text-xs text-slate-500 hover:text-indigo-400 cursor-pointer flex items-center gap-1">
                All logs <ChevronRight size={11} />
              </Link>
            </div>

            {logs.length === 0 ? (
              <div className="py-12 text-center">
                <Activity size={28} className="mx-auto text-slate-700 mb-2" />
                <p className="text-sm text-slate-600">No fetch runs yet</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-800">
                {logs.map((log) => {
                  const lc = LOG_CFG[log.status]
                  return (
                    <div key={log.id} className="px-5 py-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${lc.dot}`} />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${lc.badge} ${lc.text}`}>
                                {log.status.toUpperCase()}
                              </span>
                              <span className="text-xs text-slate-500">{fmtTime(log.startedAt)}</span>
                              <span className="text-xs text-slate-600">· {fmtDuration(log.durationMs)}</span>
                            </div>

                            {log.status === 'error' || log.status === 'warning' ? (
                              <p className="text-xs text-slate-500 mt-1.5 max-w-lg">{log.errorMessage}</p>
                            ) : (
                              <div className="flex gap-4 mt-1.5">
                                {[
                                  { label: 'Fetched',   val: log.jobsFetched,  color: 'text-slate-300' },
                                  { label: 'Added',     val: `+${log.jobsAdded}`, color: 'text-emerald-400' },
                                  { label: 'Dupes',     val: log.jobsDuplicate, color: 'text-slate-500' },
                                  { label: 'Rejected',  val: log.jobsRejected, color: 'text-slate-500' },
                                ].map(({ label, val, color }) => (
                                  <div key={label} className="text-center">
                                    <p className={`text-sm font-bold ${color}`}>{val}</p>
                                    <p className="text-[10px] text-slate-600">{label}</p>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
