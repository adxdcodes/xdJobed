import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Briefcase, Target, Bell, TrendingUp, Search, FileText,
  BrainCircuit, BookOpen, CheckCircle, Clock, ArrowRight,
  Zap, AlertCircle, ChevronRight, BarChart2, Plus
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import { DashboardSkeleton } from '../components/ui/Skeletons'
import { useToast } from '../hooks/useToast'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { MOCK_JOBS } from '../lib/mockData'

const LOGO_BG: Record<string, string> = {
  G: 'bg-blue-600', R: 'bg-emerald-700', Z: 'bg-orange-600',
  P: 'bg-violet-700', F: 'bg-amber-600', A: 'bg-slate-700',
}

const COLUMNS = [
  { id: 'saved',     label: 'Saved',     color: 'bg-slate-800 text-slate-400',        bar: 'bg-slate-600' },
  { id: 'applied',   label: 'Applied',   color: 'bg-blue-500/10 text-blue-400',       bar: 'bg-blue-500' },
  { id: 'oa',        label: 'OA',        color: 'bg-violet-500/10 text-violet-400',   bar: 'bg-violet-500' },
  { id: 'interview', label: 'Interview', color: 'bg-amber-500/10 text-amber-400',     bar: 'bg-amber-500' },
  { id: 'offer',     label: 'Offer 🎉',  color: 'bg-emerald-500/10 text-emerald-400', bar: 'bg-emerald-500' },
]

const INITIAL_APPS = [
  { jobId: '1', status: 'interview', notes: 'Final round next week', appliedDate: 'Jun 2' },
  { jobId: '6', status: 'oa',        notes: 'OA sent via email',    appliedDate: 'Jun 5' },
  { jobId: '2', status: 'applied',   notes: '',                     appliedDate: 'Jun 7' },
  { jobId: '4', status: 'saved',     notes: 'Apply by Jun 30',      appliedDate: '' },
]

const ALERTS = [
  { msg: 'Razorpay application closes in 2 days',          icon: AlertCircle, color: 'text-rose-400',   bg: 'bg-rose-500/10 border-rose-500/20' },
  { msg: '8 new jobs matching your profile today',          icon: Zap,         color: 'text-indigo-400', bg: 'bg-indigo-500/10 border-indigo-500/20' },
  { msg: "7 days since you applied to Zepto — follow up?", icon: Clock,       color: 'text-amber-400',  bg: 'bg-amber-500/10 border-amber-500/20' },
]

function StatCard({ icon: Icon, value, label, sub, color }: {
  icon: React.ElementType; value: string|number; label: string; sub?: string; color: string
}) {
  return (
    <div className="reveal bg-slate-900 rounded-2xl border border-slate-800 p-5 hover:border-slate-700 transition-colors duration-200">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color} mb-4`}>
        <Icon size={19} />
      </div>
      <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
        className="text-2xl font-extrabold text-slate-100">{value}</p>
      <p className="text-xs font-medium text-slate-500 mt-0.5">{label}</p>
      {sub && <p className="text-[11px] text-slate-700 mt-0.5">{sub}</p>}
    </div>
  )
}

function AppCard({ app, onStatusChange }: {
  app: typeof INITIAL_APPS[0]; onStatusChange: (s: string) => void
}) {
  const job = MOCK_JOBS.find((j) => j.id === app.jobId)
  if (!job) return null
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl border border-slate-800
      bg-slate-900/50 hover:bg-slate-800/50 hover:border-slate-700
      transition-all duration-150 group">
      <div className={`w-9 h-9 rounded-xl ${LOGO_BG[job.logo] || 'bg-indigo-700'}
        flex items-center justify-center text-white text-xs font-bold flex-shrink-0
        group-hover:scale-105 transition-transform duration-150`}>
        {job.logo}
      </div>
      <div className="flex-1 min-w-0">
        <Link to={`/jobs/${job.id}`}
          className="text-sm font-semibold text-slate-300 hover:text-indigo-400
            truncate block transition-colors cursor-pointer">
          {job.title}
        </Link>
        <p className="text-xs text-slate-700">{job.company} · {app.appliedDate || 'Not applied yet'}</p>
        {app.notes && <p className="text-xs text-slate-600 mt-0.5 truncate">{app.notes}</p>}
      </div>
      <select value={app.status} onChange={(e) => onStatusChange(e.target.value)}
        onClick={(e) => e.stopPropagation()}
        className="input-dark text-xs py-1.5 px-2 cursor-pointer flex-shrink-0">
        {COLUMNS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
      </select>
    </div>
  )
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)
  const [apps, setApps]       = useState(INITIAL_APPS)
  const { toast }             = useToast()
  const pageRef               = useScrollReveal<HTMLDivElement>()

  // Simulate API load
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(t)
  }, [])

  const updateStatus = (jobId: string, status: string) => {
    setApps((a) => a.map((ap) => ap.jobId === jobId ? { ...ap, status } : ap))
    const job = MOCK_JOBS.find((j) => j.id === jobId)
    const col = COLUMNS.find((c) => c.id === status)
    if (job && col) toast(`${job.title} → ${col.label}`, 'success')
  }

  const countByStatus = (s: string) => apps.filter((a) => a.status === s).length

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950">
        <Navbar />
        <div className="max-w-7xl mx-auto pt-24 pb-16 px-4">
          <div className="mb-8">
            <div className="shimmer skeleton skeleton-text w-32 mb-2" />
            <div className="shimmer skeleton skeleton-title w-48" />
          </div>
          <DashboardSkeleton />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <div ref={pageRef} className="max-w-7xl mx-auto pt-24 pb-16 px-4">

        {/* Header */}
        <div className="reveal flex items-end justify-between mb-8">
          <div>
            <p className="text-xs text-slate-700 font-semibold uppercase tracking-wide">Welcome back</p>
            <h1 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              className="text-2xl font-extrabold text-slate-100 mt-0.5">Your Dashboard</h1>
          </div>
          <Link to="/jobs"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600
              hover:bg-indigo-500 text-white text-sm font-semibold transition-all cursor-pointer btn-glow">
            <Search size={15} /> Find Jobs
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
          <StatCard icon={Briefcase}   value={apps.length}              label="Applications"  sub="Total tracked"   color="bg-indigo-500/10 text-indigo-400" />
          <StatCard icon={TrendingUp}  value={countByStatus('interview')} label="Interviews"  sub="Active rounds"   color="bg-amber-500/10 text-amber-400"   />
          <StatCard icon={Target}      value="87%"                      label="Avg Match"     sub="Across all jobs" color="bg-violet-500/10 text-violet-400"  />
          <StatCard icon={CheckCircle} value={countByStatus('offer')}   label="Offers"        sub="Received"        color="bg-emerald-500/10 text-emerald-400"/>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left */}
          <div className="lg:col-span-2 space-y-5">
            {/* Pipeline */}
            <div className="reveal bg-slate-900 rounded-2xl border border-slate-800 p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                  className="text-sm font-bold text-slate-200">Application Pipeline</h2>
                <span className="text-xs text-slate-700">{apps.length} total</span>
              </div>
              <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
                {COLUMNS.map(({ id, label, color }) => (
                  <div key={id}
                    className={`flex-1 min-w-[72px] px-3 py-2.5 rounded-xl ${color}
                      flex flex-col items-center gap-1 border border-white/5
                      hover:scale-[1.02] transition-transform duration-150 cursor-default`}>
                    <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                      className="text-lg font-extrabold">{countByStatus(id)}</span>
                    <span className="text-[11px] font-medium whitespace-nowrap">{label}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                {apps.map((app) => (
                  <AppCard key={app.jobId} app={app}
                    onStatusChange={(s) => updateStatus(app.jobId, s)} />
                ))}
              </div>
              <button
                onClick={() => toast('Manual application tracking coming soon!', 'info')}
                className="mt-3 w-full flex items-center justify-center gap-1.5 py-2
                  rounded-xl border border-dashed border-slate-800 text-xs text-slate-700
                  hover:text-slate-500 hover:border-slate-700 transition-all cursor-pointer">
                <Plus size={13} /> Add application manually
              </button>
            </div>

            {/* Skill gap */}
            <div className="reveal bg-slate-900 rounded-2xl border border-slate-800 p-5">
              <div className="flex items-center gap-2 mb-4">
                <BarChart2 size={16} className="text-violet-400" />
                <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                  className="text-sm font-bold text-slate-200">Skill Gap Analysis</h2>
              </div>
              <div className="space-y-3.5">
                {[
                  { skill: 'System Design', gap: 30, courses: 2 },
                  { skill: 'AWS / Cloud',   gap: 45, courses: 4 },
                  { skill: 'SQL Advanced',  gap: 20, courses: 1 },
                ].map(({ skill, gap, courses }) => (
                  <div key={skill}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-medium text-slate-400">{skill}</span>
                      <span className="text-xs text-amber-400 font-medium">{gap}% gap</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full
                        transition-all duration-700" style={{ width: `${gap}%` }} />
                    </div>
                    <p className="text-[11px] text-slate-700 mt-1">
                      {courses} course{courses > 1 ? 's' : ''} recommended
                    </p>
                  </div>
                ))}
              </div>
              <button
                onClick={() => toast('Full skill analysis coming soon!', 'info')}
                className="mt-4 w-full flex items-center justify-center gap-1.5
                  text-xs text-indigo-400 hover:text-indigo-300 cursor-pointer transition-colors">
                View full analysis <ChevronRight size={13} />
              </button>
            </div>
          </div>

          {/* Right */}
          <div className="space-y-5">
            {/* Alerts */}
            <div className="reveal bg-slate-900 rounded-2xl border border-slate-800 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Bell size={15} className="text-indigo-400" />
                <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                  className="text-sm font-bold text-slate-200">Smart Alerts</h2>
                <span className="ml-auto w-5 h-5 rounded-full bg-indigo-600 text-white
                  text-[10px] font-bold flex items-center justify-center">{ALERTS.length}</span>
              </div>
              <div className="space-y-2.5">
                {ALERTS.map(({ msg, icon: Icon, color, bg }, i) => (
                  <div key={i} className={`flex items-start gap-2.5 p-3 rounded-xl border ${bg}
                    hover:scale-[1.01] transition-transform duration-150 cursor-default`}>
                    <Icon size={13} className={`${color} mt-0.5 flex-shrink-0`} />
                    <p className="text-xs text-slate-400 leading-relaxed">{msg}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick actions */}
            <div className="reveal bg-slate-900 rounded-2xl border border-slate-800 p-5">
              <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                className="text-sm font-bold text-slate-200 mb-3">Quick Actions</h2>
              <div className="space-y-1">
                {[
                  { icon: Search,       label: 'Browse new matches',  to: '/jobs',    color: 'text-indigo-400 bg-indigo-500/10' },
                  { icon: FileText,     label: 'Update my resume',    to: '/profile', color: 'text-violet-400 bg-violet-500/10' },
                  { icon: BrainCircuit, label: 'Practice interviews', to: '#',        color: 'text-amber-400 bg-amber-500/10' },
                  { icon: BookOpen,     label: 'View skill courses',  to: '#',        color: 'text-emerald-400 bg-emerald-500/10' },
                ].map(({ icon: Icon, label, to, color }) => (
                  <Link key={label} to={to}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl
                      hover:bg-slate-800 transition-all duration-150 cursor-pointer group">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}>
                      <Icon size={15} />
                    </div>
                    <span className="text-sm font-medium text-slate-500 group-hover:text-slate-200 flex-1 transition-colors">
                      {label}
                    </span>
                    <ArrowRight size={13} className="text-slate-800 group-hover:text-slate-500 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Top matches */}
            <div className="reveal bg-slate-900 rounded-2xl border border-slate-800 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Zap size={14} className="text-indigo-400" />
                <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                  className="text-sm font-bold text-slate-200">Top Matches Today</h2>
              </div>
              <div className="space-y-3">
                {MOCK_JOBS.sort((a, b) => (b.matchScore||0)-(a.matchScore||0)).slice(0, 3).map((job) => (
                  <Link key={job.id} to={`/jobs/${job.id}`}
                    className="flex items-center gap-3 group cursor-pointer">
                    <div className={`w-9 h-9 rounded-xl ${LOGO_BG[job.logo]||'bg-indigo-700'}
                      flex items-center justify-center text-white text-xs font-bold flex-shrink-0
                      group-hover:scale-105 transition-transform duration-150`}>
                      {job.logo}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-400 group-hover:text-indigo-400
                        truncate transition-colors">{job.title}</p>
                      <p className="text-[11px] text-slate-700">{job.company}</p>
                    </div>
                    <span className="text-xs font-bold text-emerald-400 flex-shrink-0">{job.matchScore}%</span>
                  </Link>
                ))}
              </div>
              <Link to="/jobs" className="mt-4 flex items-center justify-center gap-1.5
                text-xs text-indigo-400 hover:text-indigo-300 cursor-pointer transition-colors">
                All matches <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
