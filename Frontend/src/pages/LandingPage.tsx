import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import { useScrollReveal } from '../hooks/useScrollReveal'
import {
  Search, Zap, Target, FileText, BrainCircuit, Bell,
  ArrowRight, CheckCircle, Star, TrendingUp, Shield,
  Globe, ChevronRight, Briefcase, BookOpen, Award, Users
} from 'lucide-react'

const FEATURES = [
  { icon: Globe,        title: 'Unified Job Search',    desc: 'Search across LinkedIn, Indeed, Naukri, company portals and campus boards — one place, no tab-hopping.', color: 'text-indigo-400',  bg: 'bg-indigo-500/10 border-indigo-500/20' },
  { icon: Target,       title: 'AI Match Scoring',      desc: 'Every job gets a fit score against your profile. Know your chances before you apply.', color: 'text-violet-400',  bg: 'bg-violet-500/10 border-violet-500/20' },
  { icon: FileText,     title: 'Tailored Resumes',      desc: 'Auto-generate a JD-specific resume with ATS-optimized keywords. One click.', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
  { icon: BrainCircuit, title: 'Interview Prep',        desc: 'Company-specific question banks and AI mock interviews with real-time feedback.', color: 'text-amber-400',   bg: 'bg-amber-500/10 border-amber-500/20' },
  { icon: Zap,          title: 'Skill Gap Analysis',    desc: "See exactly what's missing for your dream role and get curated courses to close it.", color: 'text-rose-400',    bg: 'bg-rose-500/10 border-rose-500/20' },
  { icon: Bell,         title: 'Smart Alerts',          desc: 'Deadline reminders, new matches, follow-up nudges — always stay ahead.', color: 'text-cyan-400',    bg: 'bg-cyan-500/10 border-cyan-500/20' },
]

const STEPS = [
  { icon: Users,    title: 'Build Your Profile', desc: 'Add degree, skills, projects and preferences once.' },
  { icon: Search,   title: 'Discover Matches',   desc: 'Jobs ranked by fit score from every major portal.' },
  { icon: FileText, title: 'Apply Smart',         desc: 'Tailored resume + cover letter generated in seconds.' },
  { icon: Award,    title: 'Prepare & Land',      desc: 'Company-specific AI coaching for every round.' },
]

const STATS = [
  { value: '50,000+', label: 'Active Jobs',      icon: Briefcase },
  { value: '200+',    label: 'Company Portals',  icon: Globe },
  { value: '94%',     label: 'Match Accuracy',   icon: Target },
  { value: '3×',      label: 'Faster Placement', icon: TrendingUp },
]

const TESTIMONIALS = [
  { name: 'Priya Sharma', role: 'SDE-1 @ Amazon',         college: 'NIT Trichy, CSE',   text: "HirePath's match score saved me weeks. I focused only on the top 10 matches and landed Amazon within 6 weeks.", rating: 5 },
  { name: 'Rohit Menon',  role: 'Frontend @ Razorpay',    college: 'VIT Vellore, IT',   text: 'The AI resume builder literally rewrote my resume for each JD. I went from 0 callbacks to 4 interviews in two weeks.', rating: 5 },
  { name: 'Anika Das',    role: 'Data Analyst @ Flipkart', college: 'BITS Pilani, EEE', text: 'Skill gap analysis showed me I needed SQL and Tableau. Took those courses and got placed 3 months later.', rating: 5 },
]

const SOURCES = ['LinkedIn', 'Indeed', 'Naukri', 'Internshala', 'Wellfound', 'Company Portals', 'Campus Boards']

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full
      bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
      <Zap size={11} strokeWidth={2.5} />{children}
    </span>
  )
}

function SectionTitle({ label, title, sub }: { label?: string; title: React.ReactNode; sub?: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12">
      {label && <div className="mb-3"><SectionLabel>{label}</SectionLabel></div>}
      <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
        className="text-3xl sm:text-4xl font-extrabold text-slate-100 leading-tight">
        {title}
      </h2>
      {sub && <p className="mt-4 text-base text-slate-500 leading-relaxed">{sub}</p>}
    </div>
  )
}

export default function LandingPage() {
  // Each section gets its own observer so delays are per-section
  const statsRef       = useScrollReveal<HTMLDivElement>()
  const featuresRef    = useScrollReveal<HTMLDivElement>()
  const stepsRef       = useScrollReveal<HTMLDivElement>()
  const testimonialsRef = useScrollReveal<HTMLDivElement>()
  const ctaRef         = useScrollReveal<HTMLDivElement>()

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      {/* ── HERO — fade-up on load (not scroll) ── */}
      <section className="hero-section relative overflow-hidden pt-28 pb-24 px-4 noise">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[500px]
            bg-gradient-radial from-indigo-600/20 via-violet-600/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute top-1/3 -left-40 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl" />
          <div className="absolute top-1/3 -right-40 w-72 h-72 bg-violet-600/10 rounded-full blur-3xl" />
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)', backgroundSize: '44px 44px' }} />
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="fade-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            glass border border-white/8 text-slate-400 text-xs font-medium mb-8
            hover:border-indigo-500/30 transition-all duration-300 cursor-default">
            <span className="w-2 h-2 rounded-full bg-emerald-500 glow-green" />
            50,000+ jobs aggregated live from 200+ portals
            <ChevronRight size={13} className="opacity-50" />
          </div>

          <h1 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            className="fade-up fade-up-1 text-4xl sm:text-5xl lg:text-[64px] font-extrabold leading-[1.08] tracking-tight">
            <span className="text-slate-100">Find. Apply.</span><br />
            <span className="grad-text">Prepare. Land.</span>
          </h1>

          <p className="fade-up fade-up-2 mt-6 text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            HirePath aggregates jobs from every portal, matches them to your profile with AI,
            and guides you through the entire application journey — all in one place.
          </p>

          <div className="fade-up fade-up-3 mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/auth?mode=signup"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl
                bg-indigo-600 text-white font-bold text-base cursor-pointer btn-glow">
              Get Started Free
              <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform duration-150" />
            </Link>
            <Link to="/jobs"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl
                glass border border-white/10 hover:border-indigo-500/30
                text-slate-300 hover:text-white font-semibold text-base cursor-pointer transition-all duration-200">
              <Search size={17} />Browse Jobs
            </Link>
          </div>

          <div className="fade-up fade-up-4 mt-12">
            <p className="text-xs text-slate-700 uppercase tracking-widest font-semibold mb-4">
              Jobs aggregated from
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {SOURCES.map((s) => (
                <span key={s} className="px-3.5 py-1.5 rounded-full glass border border-white/6
                  text-slate-600 text-xs font-medium hover:border-indigo-500/20 hover:text-slate-400
                  transition-all duration-200 cursor-default">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS — scroll reveal ── */}
      <section className="py-14 px-4 border-y border-slate-800/60">
        <div ref={statsRef} className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map(({ value, label, icon: Icon }, i) => (
            <div key={label} className="reveal text-center" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl
                bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-3">
                <Icon size={19} />
              </div>
              <div style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                className="text-3xl font-extrabold text-slate-100">{value}</div>
              <div className="text-sm text-slate-600 mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES — scroll reveal ── */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="reveal" ref={useScrollReveal<HTMLDivElement>()}>
            <SectionTitle
              label="Everything you need"
              title={<>One platform for your entire<br />job search journey</>}
              sub="From finding the right jobs to landing them — HirePath handles every step."
            />
          </div>
          <div ref={featuresRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map(({ icon: Icon, title, desc, color, bg }, i) => (
              <div key={title}
                className="reveal group bg-slate-900 rounded-2xl p-6 border border-slate-800 card-hover"
                style={{ transitionDelay: `${i * 60}ms` }}>
                <div className={`inline-flex items-center justify-center w-11 h-11 rounded-xl border ${bg} ${color} mb-5`}>
                  <Icon size={21} />
                </div>
                <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                  className="text-base font-bold text-slate-100 mb-2">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS — scroll reveal ── */}
      <section className="py-24 px-4 border-y border-slate-800/60 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
            w-[600px] h-[300px] bg-indigo-600/5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-5xl mx-auto">
          <div className="reveal" ref={useScrollReveal<HTMLDivElement>()}>
            <SectionTitle
              label="How it works"
              title="From profile to placement in 4 steps"
              sub="A structured journey designed specifically for students and fresh grads."
            />
          </div>
          <div ref={stepsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
            <div className="hidden lg:block absolute top-[28px] left-[calc(12.5%+28px)] right-[calc(12.5%+28px)]
              h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
            {STEPS.map(({ icon: Icon, title, desc }, i) => (
              <div key={title}
                className="reveal reveal-scale flex flex-col items-center text-center"
                style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="relative z-10 w-14 h-14 rounded-2xl
                  bg-gradient-to-br from-indigo-600 to-violet-600
                  flex items-center justify-center mb-5
                  shadow-xl shadow-indigo-900/50
                  hover:shadow-indigo-600/40 hover:scale-105 transition-all duration-200">
                  <Icon size={22} className="text-white" />
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full
                    bg-slate-900 border-2 border-indigo-500 text-indigo-400
                    text-[10px] font-bold flex items-center justify-center">{i + 1}</span>
                </div>
                <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                  className="text-sm font-bold text-slate-100 mb-1.5">{title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS — scroll reveal ── */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="reveal" ref={useScrollReveal<HTMLDivElement>()}>
            <SectionTitle
              label="Student stories"
              title="Real students, real results"
              sub="Fresh grads who used HirePath to land their dream roles."
            />
          </div>
          <div ref={testimonialsRef} className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map(({ name, role, college, text, rating }, i) => (
              <div key={name}
                className="reveal bg-slate-900 rounded-2xl p-6 border border-slate-800 card-hover"
                style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: rating }).map((_, j) => (
                    <Star key={j} size={13} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-400 leading-relaxed mb-5">"{text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600
                    flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                    {name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-200">{name}</div>
                    <div className="text-xs text-slate-600">{role}</div>
                    <div className="text-xs text-indigo-400 font-medium">{college}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA — scroll reveal ── */}
      <section className="py-20 px-4">
        <div ref={ctaRef} className="max-w-4xl mx-auto">
          <div className="reveal relative overflow-hidden rounded-3xl noise
            bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800
            px-8 py-16 text-center">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-violet-400/10 rounded-full blur-3xl" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full
                bg-white/10 border border-white/15 text-white/70 text-xs font-medium mb-5">
                <Shield size={11} /> Free for all students
              </div>
              <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Ready to find your first job?
              </h2>
              <p className="mt-4 text-white/60 text-base max-w-md mx-auto">
                Join thousands of students landing roles at Google, Amazon, Razorpay, and more.
              </p>
              <div className="mt-8">
                <Link to="/auth?mode=signup"
                  className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl
                    bg-white text-indigo-700 font-bold shadow-xl
                    hover:shadow-2xl hover:scale-[1.02] transition-all duration-200 cursor-pointer">
                  Start for Free
                  <ArrowRight size={17} className="group-hover:translate-x-0.5 transition-transform duration-150" />
                </Link>
              </div>
              <div className="mt-5 flex items-center justify-center gap-5 text-xs text-white/40 flex-wrap">
                {['No credit card', 'Free forever plan', '2 min setup'].map((t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <CheckCircle size={12} className="text-emerald-400" /> {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-slate-800/60 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Zap size={13} className="text-white" strokeWidth={2.5} />
            </div>
            <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              className="text-white font-bold text-sm">HirePath</span>
          </div>
          <p className="text-xs text-slate-700">© 2026 HirePath. Built for students, by students.</p>
          <div className="flex gap-5 text-xs">
            {['Privacy', 'Terms', 'Contact'].map((l) => (
              <a key={l} href="#"
                className="text-slate-700 hover:text-slate-300 transition-colors cursor-pointer">{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
