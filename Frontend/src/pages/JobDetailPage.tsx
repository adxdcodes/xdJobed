import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, MapPin, Briefcase, Clock, Calendar, ExternalLink,
  Bookmark, Share2, CheckCircle, AlertCircle, BrainCircuit,
  FileText, Zap, ChevronRight, Building2, Globe
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import { JobDetailSkeleton } from '../components/ui/Skeletons'
import { useToast } from '../hooks/useToast'
import { Badge, Button, Card } from '../components/ui'
import { MOCK_JOBS } from '../lib/mockData'

const LOGO_BG: Record<string, string> = {
  G: 'bg-blue-600', R: 'bg-emerald-700', Z: 'bg-orange-600',
  P: 'bg-violet-700', F: 'bg-amber-600', A: 'bg-slate-700',
}

const MATCH_TIPS = [
  { met: true,  text: 'Your React skills match this role' },
  { met: true,  text: 'B.Tech degree requirement satisfied' },
  { met: true,  text: 'Location preference matches' },
  { met: false, text: 'AWS experience recommended' },
  { met: false, text: 'System design basics would help' },
]

export default function JobDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const job = MOCK_JOBS.find((j) => j.id === id)
  const [loading,    setLoading]    = useState(true)
  const [saved,      setSaved]      = useState(false)
  const [applied,    setApplied]    = useState(false)
  const [activeTab,  setActiveTab]  = useState<'overview' | 'prep' | 'company'>('overview')
  const { toast }                   = useToast()

  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(t)
  }, [id])

  if (loading) return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="max-w-6xl mx-auto pt-24 pb-16 px-4">
        <div className="shimmer skeleton skeleton-text w-32 mb-6 rounded-xl" />
        <JobDetailSkeleton />
      </div>
    </div>
  )

  if (!job) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-center">
        <AlertCircle size={40} className="mx-auto text-slate-700 mb-3" />
        <p className="text-slate-600">Job not found</p>
        <button onClick={() => navigate('/jobs')} className="mt-3 text-indigo-400 text-sm cursor-pointer">← Back</button>
      </div>
    </div>
  )

  const matchColor = job.matchScore! >= 85 ? 'text-emerald-400' : job.matchScore! >= 70 ? 'text-indigo-400' : 'text-amber-400'
  const matchBar   = job.matchScore! >= 85 ? 'bg-emerald-500' : job.matchScore! >= 70 ? 'bg-indigo-500' : 'bg-amber-500'
  const matchBorder = job.matchScore! >= 85 ? 'border-emerald-500/20' : job.matchScore! >= 70 ? 'border-indigo-500/20' : 'border-amber-500/20'
  const matchBg    = job.matchScore! >= 85 ? 'bg-emerald-500/5' : job.matchScore! >= 70 ? 'bg-indigo-500/5' : 'bg-amber-500/5'

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="max-w-6xl mx-auto pt-24 pb-16 px-4">

        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-slate-700 mb-6">
          <Link to="/jobs" className="hover:text-slate-400 cursor-pointer transition-colors flex items-center gap-1">
            <ArrowLeft size={13} /> Jobs
          </Link>
          <ChevronRight size={11} />
          <span className="text-slate-500">{job.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* ── Main ─────────────────────── */}
          <div className="lg:col-span-2 space-y-5">

            {/* Header card */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-2xl ${LOGO_BG[job.logo] || 'bg-indigo-700'}
                  flex items-center justify-center text-white text-xl font-bold shadow-xl flex-shrink-0`}>
                  {job.logo}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h1 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                        className="text-xl font-extrabold text-slate-100">{job.title}</h1>
                      <p className="text-sm text-slate-600 mt-0.5">{job.company}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => { setSaved(!saved); toast(saved ? 'Removed from saved' : `${job.title} saved!`, saved ? 'info' : 'success') }}
                        className={`p-2 rounded-xl border transition-all duration-150 cursor-pointer
                          ${saved
                            ? 'bg-indigo-500/15 border-indigo-500/30 text-indigo-400'
                            : 'bg-slate-800 border-slate-700 text-slate-600 hover:border-indigo-500/30 hover:text-indigo-400'
                          }`}>
                        <Bookmark size={16} className={saved ? 'fill-current' : ''} />
                      </button>
                      <button
                        onClick={() => { navigator.clipboard?.writeText(window.location.href); toast('Link copied to clipboard!', 'success') }}
                        className="p-2 rounded-xl border border-slate-700 bg-slate-800
                        text-slate-600 hover:text-slate-300 hover:border-slate-600 transition-all cursor-pointer">
                        <Share2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600">
                    <span className="flex items-center gap-1.5"><MapPin size={12} />{job.location}</span>
                    <span className="flex items-center gap-1.5"><Briefcase size={12} />{job.salary}</span>
                    <span className="flex items-center gap-1.5"><Clock size={12} />{job.posted}</span>
                    <span className="flex items-center gap-1.5 text-rose-400/70 font-medium">
                      <Calendar size={12} />Deadline: {job.deadline}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <Badge variant="primary">{job.type}</Badge>
                    {job.tags.map((t) => <Badge key={t}>{t}</Badge>)}
                    {job.isNew && <Badge variant="success">New</Badge>}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-slate-700">
                  <Globe size={11} />via <span className="text-slate-500 font-medium ml-1">{job.source}</span>
                </span>
                <a href={job.sourceUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-medium cursor-pointer transition-colors">
                  View original <ExternalLink size={11} />
                </a>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 bg-slate-900 rounded-2xl border border-slate-800 p-1.5">
              {(['overview', 'prep', 'company'] as const).map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-2 rounded-xl text-sm font-semibold capitalize transition-all duration-150 cursor-pointer
                    ${activeTab === tab
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/50'
                      : 'text-slate-600 hover:text-slate-300 hover:bg-slate-800'
                    }`}>
                  {tab === 'prep' ? 'Prep Guide' : tab === 'company' ? 'Company' : 'Overview'}
                </button>
              ))}
            </div>

            {/* Tab content */}
            {activeTab === 'overview' && (
              <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-6">
                <div>
                  <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                    className="text-sm font-bold text-slate-200 mb-3">About the Role</h2>
                  <p className="text-sm text-slate-500 leading-relaxed">{job.description}</p>
                </div>
                <div>
                  <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                    className="text-sm font-bold text-slate-200 mb-3">Responsibilities</h2>
                  <ul className="space-y-2">
                    {job.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2.5 text-sm text-slate-500">
                        <CheckCircle size={14} className="text-indigo-500 mt-0.5 flex-shrink-0" />{r}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                    className="text-sm font-bold text-slate-200 mb-3">Requirements</h2>
                  <ul className="space-y-2">
                    {job.requirements.map((r) => (
                      <li key={r} className="flex items-start gap-2 text-sm text-slate-500">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-700 mt-2 flex-shrink-0" />{r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'prep' && (
              <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-5">
                <div className="flex items-center gap-2">
                  <BrainCircuit size={17} className="text-indigo-400" />
                  <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                    className="text-sm font-bold text-slate-200">Interview Prep — {job.company}</h2>
                </div>
                {[
                  { round: 'Online Assessment',  topics: ['DSA — Arrays, Trees, Graphs', 'Time complexity', 'Coding on HackerRank'],             time: '90 min' },
                  { round: 'Technical Round 1',  topics: ['Core CS concepts', 'OOP principles', 'System design basics'],                         time: '60 min' },
                  { round: 'Technical Round 2',  topics: ['Advanced problem solving', 'Database design + SQL', 'Behavioural + projects'],         time: '60 min' },
                ].map(({ round, topics, time }) => (
                  <div key={round} className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60
                    hover:border-indigo-500/20 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                        className="text-sm font-semibold text-slate-300">{round}</p>
                      <Badge variant="primary">{time}</Badge>
                    </div>
                    <ul className="space-y-1.5">
                      {topics.map((t) => (
                        <li key={t} className="flex items-center gap-2 text-xs text-slate-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/50 flex-shrink-0" />{t}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <Button variant="secondary" fullWidth>
                  <BrainCircuit size={15} /> Start Mock Interview
                </Button>
              </div>
            )}

            {activeTab === 'company' && (
              <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-5">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl ${LOGO_BG[job.logo] || 'bg-indigo-700'} flex items-center justify-center text-white font-bold text-lg`}>
                    {job.logo}
                  </div>
                  <div>
                    <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                      className="text-base font-bold text-slate-200">{job.company}</p>
                    <a href={job.sourceUrl} className="text-xs text-indigo-400 flex items-center gap-1 hover:text-indigo-300 cursor-pointer transition-colors">
                      Careers page <ExternalLink size={10} />
                    </a>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Glassdoor', value: '4.2/5 ⭐', sub: '12k reviews' },
                    { label: 'Avg Package', value: '₹28 LPA', sub: 'for SDE' },
                    { label: 'Interview', value: 'Hard', sub: '3–4 rounds' },
                  ].map(({ label, value, sub }) => (
                    <div key={label} className="p-3 rounded-xl bg-slate-800 border border-slate-700">
                      <p className="text-xs text-slate-600">{label}</p>
                      <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                        className="text-sm font-bold text-slate-200 mt-0.5">{value}</p>
                      <p className="text-xs text-slate-600">{sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── Sidebar ───────────────────── */}
          <div className="space-y-5">
            {/* Match score */}
            {job.matchScore && (
              <div className={`bg-slate-900 rounded-2xl border ${matchBorder} ${matchBg} p-5`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Zap size={15} className={matchColor} />
                    <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                      className="text-sm font-bold text-slate-200">Match Score</span>
                  </div>
                  <span className={`text-2xl font-extrabold ${matchColor}`}>{job.matchScore}%</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden mb-4">
                  <div className={`h-full rounded-full ${matchBar} transition-all duration-700`}
                    style={{ width: `${job.matchScore}%` }} />
                </div>
                <div className="space-y-2">
                  {MATCH_TIPS.map(({ met, text }, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs">
                      {met
                        ? <CheckCircle size={13} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                        : <AlertCircle size={13} className="text-amber-500 mt-0.5 flex-shrink-0" />
                      }
                      <span className={met ? 'text-slate-400' : 'text-slate-600'}>{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Apply CTA */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5">
              <Button fullWidth size="lg" onClick={() => { setApplied(true); toast(`Applied to ${job.title} — added to tracker!`, 'success') }}
                variant={applied ? 'secondary' : 'primary'}
                className={`rounded-xl ${applied ? '!text-emerald-400 !border-emerald-500/30' : ''}`}>
                {applied ? <><CheckCircle size={16} /> Applied!</> : <><Zap size={15} /> Apply Now</>}
              </Button>
              {!applied && (
                <button className="mt-3 w-full text-center text-sm text-indigo-400
                  hover:text-indigo-300 cursor-pointer transition-colors font-medium">
                  <FileText size={13} className="inline mr-1" />
                  Generate tailored resume first
                </button>
              )}
            </div>

            {/* Quick actions */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-1">
              <p className="text-[11px] font-semibold text-slate-700 uppercase tracking-wide mb-3">Quick Actions</p>
              {[
                { icon: FileText, label: 'Tailor resume for this job', color: 'text-indigo-400' },
                { icon: BrainCircuit, label: 'Generate cover letter', color: 'text-violet-400' },
                { icon: Building2, label: `Find alumni at ${job.company}`, color: 'text-emerald-400' },
              ].map(({ icon: Icon, label, color }) => (
                <button key={label}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl
                    text-sm font-medium text-slate-600 hover:text-slate-200 hover:bg-slate-800
                    transition-all duration-150 cursor-pointer text-left">
                  <Icon size={15} className={color} />{label}
                </button>
              ))}
            </div>

            {/* Similar jobs */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5">
              <p className="text-[11px] font-semibold text-slate-700 uppercase tracking-wide mb-3">Similar Jobs</p>
              <div className="space-y-3">
                {MOCK_JOBS.filter((j) => j.id !== job.id).slice(0, 3).map((j) => (
                  <Link key={j.id} to={`/jobs/${j.id}`}
                    className="flex items-center gap-3 group cursor-pointer">
                    <div className={`w-8 h-8 rounded-lg ${LOGO_BG[j.logo] || 'bg-indigo-700'}
                      flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                      {j.logo}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-400 group-hover:text-indigo-400
                        truncate transition-colors">{j.title}</p>
                      <p className="text-[11px] text-slate-700">{j.company}</p>
                    </div>
                    <span className="text-[10px] font-bold text-indigo-400 flex-shrink-0">{j.matchScore}%</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
