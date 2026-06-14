import { Link } from 'react-router-dom'
import {
  Globe, Database, Users, TrendingUp, AlertCircle,
  CheckCircle, PauseCircle, Activity, ArrowRight,
  RefreshCw, ChevronRight, Zap, Clock
} from 'lucide-react'
import {
  MOCK_PORTALS, MOCK_LOGS, ADMIN_STATS
} from '../../lib/adminMockData'

// ── Helpers ──────────────────────────────────────────────────────
function fmtTime(iso: string | null) {
  if (!iso) return '—'
  return new Date(iso).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
  })
}

function fmtDuration(ms: number) {
  if (ms < 1000) return `${ms}ms`
  return `${(ms / 1000).toFixed(1)}s`
}

// ── Sub-components ───────────────────────────────────────────────

function StatCard({
  label, value, sub, icon: Icon, trend, color,
}: {
  label: string; value: string | number; sub?: string
  icon: React.ElementType; trend?: string; color: string
}) {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <Icon size={18} />
        </div>
        {trend && (
          <span className="text-xs font-semibold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">
            {trend}
          </span>
        )}
      </div>
      <p
        className="text-2xl font-extrabold text-white"
        style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
      >
        {value}
      </p>
      <p className="text-xs text-slate-400 mt-0.5">{label}</p>
      {sub && <p className="text-[11px] text-slate-600 mt-1">{sub}</p>}
    </div>
  )
}

const STATUS_CONFIG = {
  active:  { dot: 'bg-emerald-500', text: 'text-emerald-400', label: 'Active',  icon: CheckCircle },
  paused:  { dot: 'bg-amber-500',   text: 'text-amber-400',   label: 'Paused',  icon: PauseCircle },
  error:   { dot: 'bg-rose-500',    text: 'text-rose-400',    label: 'Error',   icon: AlertCircle },
  pending: { dot: 'bg-slate-500',   text: 'text-slate-400',   label: 'Pending', icon: Clock },
}

const LOG_COLOR = {
  success: { bg: 'bg-emerald-500/10 border-emerald-500/20', text: 'text-emerald-400', dot: 'bg-emerald-500' },
  warning: { bg: 'bg-amber-500/10 border-amber-500/20',     text: 'text-amber-400',   dot: 'bg-amber-500' },
  error:   { bg: 'bg-rose-500/10 border-rose-500/20',       text: 'text-rose-400',    dot: 'bg-rose-500' },
  info:    { bg: 'bg-blue-500/10 border-blue-500/20',       text: 'text-blue-400',    dot: 'bg-blue-500' },
}

// ── Page ─────────────────────────────────────────────────────────
export default function AdminOverview() {
  const stats = ADMIN_STATS
  const errorPortals = MOCK_PORTALS.filter((p) => p.status === 'error')

  return (
    <div className="max-w-7xl mx-auto space-y-7">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1
            className="text-2xl font-extrabold text-white"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            Admin Overview
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            HirePath aggregation pipeline · {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
        <Link
          to="/admin/portals"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          <Globe size={15} />
          Manage Portals
        </Link>
      </div>

      {/* Error banner */}
      {errorPortals.length > 0 && (
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20">
          <AlertCircle size={18} className="text-rose-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-rose-400">
              {errorPortals.length} portal{errorPortals.length > 1 ? 's' : ''} need attention
            </p>
            <p className="text-xs text-rose-400/70 mt-0.5">
              {errorPortals.map((p) => p.name).join(', ')} — check logs for details
            </p>
          </div>
          <Link
            to="/admin/logs"
            className="text-xs text-rose-400 font-semibold hover:text-rose-300 cursor-pointer flex-shrink-0"
          >
            View Logs →
          </Link>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={Database}
          label="Total Jobs in DB"
          value={stats.totalJobs.toLocaleString()}
          sub="Across all portals"
          trend={`+${stats.jobsAddedToday} today`}
          color="bg-indigo-500/10 text-indigo-400"
        />
        <StatCard
          icon={Globe}
          label="Active Portals"
          value={stats.activePortals}
          sub={`${stats.portalsWithErrors} error · ${stats.portalspaused} paused`}
          color="bg-emerald-500/10 text-emerald-400"
        />
        <StatCard
          icon={Users}
          label="Registered Users"
          value={stats.totalUsers.toLocaleString()}
          trend={`+${stats.newUsersToday} today`}
          color="bg-violet-500/10 text-violet-400"
        />
        <StatCard
          icon={TrendingUp}
          label="Avg Fetch Success"
          value={`${stats.avgFetchSuccessRate}%`}
          sub="Last 7 days"
          color="bg-amber-500/10 text-amber-400"
        />
      </div>

      {/* Two column layout */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* ── Portal Health ─── */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Activity size={16} className="text-indigo-400" />
              <h2
                className="text-sm font-bold text-white"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                Portal Health
              </h2>
            </div>
            <Link
              to="/admin/portals"
              className="text-xs text-slate-500 hover:text-indigo-400 cursor-pointer flex items-center gap-1 transition-colors"
            >
              Manage <ChevronRight size={11} />
            </Link>
          </div>

          <div className="divide-y divide-slate-800">
            {MOCK_PORTALS.map((portal) => {
              const cfg = STATUS_CONFIG[portal.status]
              const StatusIcon = cfg.icon
              return (
                <Link
                  key={portal.id}
                  to={`/admin/portals/${portal.id}`}
                  className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-800/50 transition-colors cursor-pointer group"
                >
                  {/* Status dot */}
                  <div className="relative flex-shrink-0">
                    <div className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                    {portal.status === 'active' && (
                      <div className={`absolute inset-0 rounded-full ${cfg.dot} animate-ping opacity-40`} />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-slate-200 group-hover:text-white truncate transition-colors">
                        {portal.name}
                      </p>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-500 uppercase tracking-wide flex-shrink-0">
                        {portal.type}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Last run: {fmtTime(portal.lastFetched)} · +{portal.newJobsLastRun} jobs
                    </p>
                  </div>

                  {/* Metrics */}
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs font-semibold text-slate-300">
                      {portal.avgResponseMs}ms
                    </p>
                    <p className={`text-[11px] font-medium ${portal.errorRate > 5 ? 'text-rose-400' : 'text-slate-500'}`}>
                      {portal.errorRate}% err
                    </p>
                  </div>

                  <StatusIcon size={14} className={`${cfg.text} flex-shrink-0`} />
                </Link>
              )
            })}
          </div>
        </div>

        {/* ── Recent Fetch Logs ─── */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <RefreshCw size={16} className="text-indigo-400" />
              <h2
                className="text-sm font-bold text-white"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                Recent Fetch Runs
              </h2>
            </div>
            <Link
              to="/admin/logs"
              className="text-xs text-slate-500 hover:text-indigo-400 cursor-pointer flex items-center gap-1 transition-colors"
            >
              All logs <ChevronRight size={11} />
            </Link>
          </div>

          <div className="divide-y divide-slate-800">
            {MOCK_LOGS.map((log) => {
              const c = LOG_COLOR[log.status]
              return (
                <div key={log.id} className="px-5 py-3.5">
                  <div className="flex items-start gap-3">
                    <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${c.dot}`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-medium text-slate-200 truncate">
                          {log.portalName}
                        </p>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full border ${c.bg} ${c.text}`}>
                          {log.status.toUpperCase()}
                        </span>
                      </div>

                      {log.status === 'error' || log.status === 'warning' ? (
                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                          {log.errorMessage}
                        </p>
                      ) : (
                        <p className="text-xs text-slate-500 mt-0.5">
                          +{log.jobsAdded} new · {log.jobsDuplicate} dupes · {fmtDuration(log.durationMs)}
                        </p>
                      )}
                    </div>

                    <p className="text-[11px] text-slate-600 flex-shrink-0">
                      {fmtTime(log.startedAt)}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="px-5 py-3 border-t border-slate-800">
            <Link
              to="/admin/logs"
              className="flex items-center justify-center gap-1.5 text-xs text-slate-500 hover:text-indigo-400 cursor-pointer transition-colors"
            >
              View all fetch logs <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>

      {/* ── Today's Aggregation Summary ── */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5">
        <div className="flex items-center gap-2 mb-5">
          <Zap size={16} className="text-indigo-400" />
          <h2
            className="text-sm font-bold text-white"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            Today's Aggregation Pipeline
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Jobs Fetched', value: '1,284', sub: 'Raw from all portals', color: 'text-blue-400' },
            { label: 'After Dedup', value: '643',   sub: `${stats.duplicatesRemovedToday} duplicates removed`, color: 'text-indigo-400' },
            { label: 'Added to DB',  value: '643',   sub: 'Stored in PostgreSQL', color: 'text-emerald-400' },
            { label: 'Expired Removed', value: '31', sub: 'Past deadline', color: 'text-slate-400' },
          ].map(({ label, value, sub, color }) => (
            <div key={label} className="bg-slate-800/50 rounded-xl p-4">
              <p className={`text-xl font-extrabold ${color}`} style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                {value}
              </p>
              <p className="text-xs font-medium text-slate-300 mt-0.5">{label}</p>
              <p className="text-[11px] text-slate-600 mt-0.5">{sub}</p>
            </div>
          ))}
        </div>

        {/* Pipeline visual */}
        <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1">
          {[
            { label: 'Portal APIs', icon: Globe, count: '1,284' },
            { label: 'Parse & Normalize', icon: RefreshCw, count: '→' },
            { label: 'Deduplicate', icon: Activity, count: '−641' },
            { label: 'Store in DB', icon: Database, count: '643' },
          ].map(({ label, icon: Icon, count }, i) => (
            <div key={label} className="flex items-center gap-2 flex-shrink-0">
              <div className="flex flex-col items-center gap-1.5 bg-slate-800 rounded-xl px-4 py-3 min-w-[100px]">
                <Icon size={16} className="text-indigo-400" />
                <p className="text-xs font-bold text-white">{count}</p>
                <p className="text-[10px] text-slate-500 text-center leading-tight">{label}</p>
              </div>
              {i < 3 && <ChevronRight size={14} className="text-slate-700 flex-shrink-0" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
