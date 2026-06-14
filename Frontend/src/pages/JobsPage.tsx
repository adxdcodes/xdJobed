import { useState, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Search, SlidersHorizontal, MapPin, Briefcase, Clock,
  Zap, Bookmark, X, ChevronDown
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import { Badge } from '../components/ui'
import { JobsGridSkeleton } from '../components/ui/Skeletons'
import { useToast } from '../hooks/useToast'
import { MOCK_JOBS, JOB_TYPES, LOCATIONS, SKILLS_LIST, type Job } from '../lib/mockData'

// ── Match ring ──────────────────────────────────────────────
function MatchRing({ score }: { score: number }) {
  const color = score >= 85 ? '#10B981' : score >= 70 ? '#6366F1' : '#F59E0B'
  const r = 20, circ = 2 * Math.PI * r
  return (
    <div className="relative w-12 h-12 flex-shrink-0">
      <svg viewBox="0 0 48 48" className="w-full h-full -rotate-90">
        <circle cx="24" cy="24" r={r} fill="none" stroke="#1E293B" strokeWidth="4" />
        <circle cx="24" cy="24" r={r} fill="none" stroke={color} strokeWidth="4"
          strokeDasharray={`${(score / 100) * circ} ${circ}`} strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 600ms ease' }} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[10px] font-bold" style={{ color }}>{score}%</span>
      </div>
    </div>
  )
}

const LOGO_BG: Record<string, string> = {
  G: 'bg-blue-600', R: 'bg-emerald-700', Z: 'bg-orange-600',
  P: 'bg-violet-700', F: 'bg-amber-600', A: 'bg-slate-700',
}

// ── Job Card ────────────────────────────────────────────────
function JobCard({ job, saved, onSave }: { job: Job; saved: boolean; onSave: () => void }) {
  const navigate  = useNavigate()
  const { toast } = useToast()
  const typeVariant: Record<string, 'primary'|'success'|'purple'|'default'> = {
    'Full-time': 'primary', 'Internship': 'success', 'Remote': 'purple', 'Part-time': 'default',
  }

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation()
    onSave()
    toast(
      saved ? 'Job removed from saved' : `${job.title} saved!`,
      saved ? 'info' : 'success'
    )
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`View ${job.title} at ${job.company}`}
      onClick={() => navigate(`/jobs/${job.id}`)}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/jobs/${job.id}`)}
      className="group bg-slate-900 rounded-2xl border border-slate-800 p-5
        card-hover cursor-pointer relative overflow-hidden outline-none
        focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2
        focus-visible:ring-offset-slate-950"
    >
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r
        from-transparent via-indigo-500/0 to-transparent
        group-hover:via-indigo-500/50 transition-all duration-300" />

      <div className="flex items-start gap-3">
        <div className={`w-11 h-11 rounded-xl ${LOGO_BG[job.logo] || 'bg-indigo-700'}
          flex items-center justify-center text-white text-base font-bold flex-shrink-0
          shadow-lg group-hover:scale-105 transition-transform duration-200`}>
          {job.logo}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                  className="text-sm font-bold text-slate-200
                    group-hover:text-indigo-400 transition-colors duration-150">
                  {job.title}
                </h3>
                {job.isNew && <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/15 text-emerald-400">NEW</span>}
                {job.isHot && <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-orange-500/15 text-orange-400">HOT</span>}
              </div>
              <p className="text-xs text-slate-600 mt-0.5">{job.company}</p>
            </div>
            <div className="flex items-center gap-1.5">
              {job.matchScore && <MatchRing score={job.matchScore} />}
              <button
                onClick={handleSave}
                aria-label={saved ? 'Remove from saved' : 'Save job'}
                className={`p-1.5 rounded-lg transition-all duration-150 cursor-pointer
                  ${saved
                    ? 'text-indigo-400 bg-indigo-500/15'
                    : 'text-slate-700 hover:text-indigo-400 hover:bg-indigo-500/10'
                  }`}>
                <Bookmark size={15} className={saved ? 'fill-current' : ''} />
              </button>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600">
            <span className="flex items-center gap-1"><MapPin size={11} />{job.location}</span>
            <span className="flex items-center gap-1"><Briefcase size={11} />{job.salary}</span>
            <span className="flex items-center gap-1"><Clock size={11} />{job.posted}</span>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            <Badge variant={typeVariant[job.type] || 'default'}>{job.type}</Badge>
            {job.tags.slice(0, 3).map((t) => <Badge key={t}>{t}</Badge>)}
            {job.tags.length > 3 && <Badge>+{job.tags.length - 3}</Badge>}
          </div>

          <div className="mt-3 flex items-center justify-between">
            <span className="text-xs text-slate-700">
              via <span className="text-slate-500 font-medium">{job.source}</span>
            </span>
            <span className="text-xs text-rose-400/80 font-medium">⏱ {job.deadline}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Filter pill ─────────────────────────────────────────────
function FilterPill({ label, active, onToggle }: { label: string; active: boolean; onToggle: () => void }) {
  return (
    <button onClick={onToggle}
      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium
        transition-all duration-150 cursor-pointer whitespace-nowrap
        ${active
          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/40'
          : 'bg-slate-800 text-slate-500 border border-slate-700 hover:border-slate-600 hover:text-slate-300'
        }`}>
      {active && <X size={10} />}{label}
    </button>
  )
}

// ── Page ────────────────────────────────────────────────────
export default function JobsPage() {
  const [loading,      setLoading]      = useState(true)
  const [query,        setQuery]        = useState('')
  const [typeFilters,  setTypeFilters]  = useState<string[]>([])
  const [locFilters,   setLocFilters]   = useState<string[]>([])
  const [skillFilters, setSkillFilters] = useState<string[]>([])
  const [sortBy,       setSortBy]       = useState<'match'|'recent'|'deadline'>('match')
  const [savedJobs,    setSavedJobs]    = useState<string[]>([])
  const [showFilters,  setShowFilters]  = useState(false)
  const { toast } = useToast()

  // Simulate API loading
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(t)
  }, [])

  const toggle = <T extends string>(arr: T[], set: React.Dispatch<React.SetStateAction<T[]>>, v: T) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])

  const activeCount = typeFilters.length + locFilters.length + skillFilters.length

  const clearAll = () => {
    setTypeFilters([]); setLocFilters([]); setSkillFilters([]); setQuery('')
    toast('Filters cleared', 'info')
  }

  const filtered = useMemo(() => {
    let jobs = MOCK_JOBS
    if (query.trim()) {
      const q = query.toLowerCase()
      jobs = jobs.filter((j) =>
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.tags.some((t) => t.toLowerCase().includes(q))
      )
    }
    if (typeFilters.length)  jobs = jobs.filter((j) => typeFilters.includes(j.type))
    if (locFilters.length)   jobs = jobs.filter((j) => locFilters.some((l) => j.location.toLowerCase().includes(l.toLowerCase())))
    if (skillFilters.length) jobs = jobs.filter((j) => skillFilters.some((s) => j.tags.some((t) => t.toLowerCase().includes(s.toLowerCase()))))
    return [...jobs].sort((a, b) => sortBy === 'match' ? (b.matchScore || 0) - (a.matchScore || 0) : 0)
  }, [query, typeFilters, locFilters, skillFilters, sortBy])

  const handleToggleSave = (job: Job) => {
    setSavedJobs((prev) => {
      const isSaved = prev.includes(job.id)
      if (!isSaved) toast(`${job.title} saved!`, 'success')
      else toast('Removed from saved', 'info')
      return isSaved ? prev.filter((x) => x !== job.id) : [...prev, job.id]
    })
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      {/* Sticky search bar */}
      <div className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 pt-16 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 space-y-3">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600" />
              <input type="text" value={query} onChange={(e) => setQuery(e.target.value)}
                placeholder="Search jobs, companies, or skills..."
                className="input-dark w-full pl-10 pr-8" />
              {query && (
                <button onClick={() => setQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-600
                    hover:text-slate-300 cursor-pointer transition-colors">
                  <X size={14} />
                </button>
              )}
            </div>

            <button onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium
                transition-all duration-150 cursor-pointer
                ${showFilters || activeCount > 0
                  ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-400'
                  : 'border-slate-700 bg-slate-800 text-slate-400 hover:text-white hover:border-slate-600'
                }`}>
              <SlidersHorizontal size={15} />
              Filters
              {activeCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] font-bold
                  flex items-center justify-center">{activeCount}</span>
              )}
            </button>

            <div className="relative">
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="input-dark pr-8 appearance-none cursor-pointer">
                <option value="match">Best Match</option>
                <option value="recent">Most Recent</option>
                <option value="deadline">Deadline Soon</option>
              </select>
              <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
            </div>
          </div>

          {/* Animated filter panel */}
          <div className={`overflow-hidden transition-all duration-300 ease-in-out
            ${showFilters ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="pt-2 pb-1 space-y-3 border-t border-slate-800">
              {[
                { label: 'Type',     items: JOB_TYPES,   arr: typeFilters,  set: setTypeFilters  as React.Dispatch<React.SetStateAction<string[]>> },
                { label: 'Location', items: LOCATIONS,   arr: locFilters,   set: setLocFilters   as React.Dispatch<React.SetStateAction<string[]>> },
                { label: 'Skills',   items: SKILLS_LIST, arr: skillFilters, set: setSkillFilters as React.Dispatch<React.SetStateAction<string[]>> },
              ].map(({ label, items, arr, set }) => (
                <div key={label} className="flex items-center gap-3 flex-wrap">
                  <span className="text-[11px] font-semibold text-slate-700 uppercase tracking-wide w-12">{label}</span>
                  {items.map((item) => (
                    <FilterPill key={item} label={item} active={arr.includes(item)}
                      onToggle={() => toggle(arr, set, item)} />
                  ))}
                </div>
              ))}
              {activeCount > 0 && (
                <button onClick={clearAll}
                  className="text-xs text-rose-400 hover:text-rose-300 font-medium cursor-pointer transition-colors">
                  Clear all filters
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {!loading && (
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-sm font-semibold text-slate-300">{filtered.length} jobs found</p>
              {activeCount > 0 && <p className="text-xs text-slate-700 mt-0.5">Filtered from {MOCK_JOBS.length} total</p>}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-indigo-400
              bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 rounded-xl font-medium">
              <Zap size={11} strokeWidth={2.5} /> AI match scores active
            </div>
          </div>
        )}

        {/* Skeleton or real content */}
        {loading ? (
          <JobsGridSkeleton count={6} />
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <Search size={36} className="mx-auto text-slate-800 mb-3" />
            <p className="text-sm font-semibold text-slate-600">No jobs match your search</p>
            <button onClick={clearAll}
              className="mt-3 text-sm text-indigo-400 hover:text-indigo-300 cursor-pointer transition-colors">
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filtered.map((job) => (
              <JobCard key={job.id} job={job}
                saved={savedJobs.includes(job.id)}
                onSave={() => handleToggleSave(job)} />
            ))}
          </div>
        )}

        {!loading && filtered.length > 0 && (
          <div className="mt-8 flex items-center justify-center gap-1.5">
            {[1, 2, 3, '...', 12].map((p, i) => (
              <button key={i}
                className={`w-9 h-9 rounded-xl text-sm font-medium cursor-pointer transition-all duration-150
                  ${p === 1
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/40'
                    : 'bg-slate-800 text-slate-500 border border-slate-700 hover:border-slate-600 hover:text-slate-300'
                  }`}>
                {p}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
