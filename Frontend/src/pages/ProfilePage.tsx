import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  User, GraduationCap, Code2, Briefcase, MapPin, Link2,
  ChevronRight, ChevronLeft, Check, Plus, X, Upload,
  GitFork, Globe, Zap, Save
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import { Button, Input, Select, Textarea, Badge } from '../components/ui'
import { useToast } from '../hooks/useToast'

const STEPS = [
  { id: 'personal',    label: 'Personal',    icon: User },
  { id: 'education',   label: 'Education',   icon: GraduationCap },
  { id: 'skills',      label: 'Skills',      icon: Code2 },
  { id: 'experience',  label: 'Experience',  icon: Briefcase },
  { id: 'preferences', label: 'Preferences', icon: MapPin },
]

const SKILL_SUGGESTIONS = [
  'React','Python','Java','JavaScript','TypeScript','Node.js',
  'SQL','Machine Learning','AWS','Spring Boot','MongoDB','Docker',
  'Kubernetes','TensorFlow','Flutter','Android','iOS','C++',
  'Go','Rust','Redis','GraphQL','REST APIs','Git',
]

const BRANCHES   = ['Computer Science','Information Technology','Electronics','Electrical','Mechanical','Civil','Chemical','Other']
const DEGREES    = ['B.Tech','B.E.','M.Tech','MCA','BCA','B.Sc','MBA','Other']
const YEARS      = ['2024','2025','2026','2027','2028']
const ROLES      = ['Software Engineer','Frontend Developer','Backend Developer','Full Stack Developer','Data Scientist','ML Engineer','DevOps Engineer','Product Manager','UI/UX Designer','Cybersecurity Analyst']
const LOCATIONS  = ['Bangalore','Mumbai','Delhi','Hyderabad','Pune','Chennai','Kolkata','Remote','Open to anywhere']

interface ProfileData {
  full_name:string; email:string; phone:string; bio:string; avatar:string
  college:string; branch:string; degree:string; grad_year:string; cgpa:string
  skills:string[]; certifications:string
  internships:{company:string;role:string;duration:string;desc:string}[]
  projects:{name:string;tech:string;desc:string;url:string}[]
  preferred_roles:string[]; locations:string[]; salary_min:string; remote:boolean
  linkedin:string; github:string; portfolio:string
}

const INITIAL: ProfileData = {
  full_name:'',email:'',phone:'',bio:'',avatar:'',
  college:'',branch:'',degree:'',grad_year:'',cgpa:'',
  skills:[],certifications:'',
  internships:[],
  projects:[{name:'',tech:'',desc:'',url:''}],
  preferred_roles:[],locations:[],salary_min:'',remote:false,
  linkedin:'',github:'',portfolio:'',
}

// ── Section wrapper ───────────────────────────────────────────
function Section({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-5">
      {children}
    </div>
  )
}

// ── Chip toggle button ────────────────────────────────────────
function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-150 cursor-pointer
        ${active
          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/40'
          : 'bg-slate-800 text-slate-500 border border-slate-700 hover:border-slate-600 hover:text-slate-300'
        }`}>
      {label}
    </button>
  )
}

// ── Step content ──────────────────────────────────────────────

function PersonalStep({ data, set }: { data: ProfileData; set: (d: Partial<ProfileData>) => void }) {
  return (
    <Section>
      {/* Avatar */}
      <div className="flex items-center gap-5">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600
          flex items-center justify-center text-white text-2xl font-bold flex-shrink-0 shadow-xl">
          {data.full_name ? data.full_name[0].toUpperCase() : <User size={28} />}
        </div>
        <div>
          <button className="inline-flex items-center gap-2 px-3 py-2 rounded-xl
            bg-slate-800 border border-slate-700 text-sm font-medium text-slate-400
            hover:text-white hover:border-slate-600 transition-all cursor-pointer">
            <Upload size={14} /> Upload Photo
          </button>
          <p className="text-xs text-slate-700 mt-1.5">JPG, PNG up to 2MB</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Full Name" placeholder="Priya Sharma"
          value={data.full_name} onChange={(e) => set({ full_name: e.target.value })}
          required icon={<User size={14} />} />
        <Input label="Email" type="email" placeholder="priya@example.com"
          value={data.email} onChange={(e) => set({ email: e.target.value })} required />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Phone" type="tel" placeholder="+91 98765 43210"
          value={data.phone} onChange={(e) => set({ phone: e.target.value })} />
        <Input label="LinkedIn" placeholder="linkedin.com/in/priya"
          value={data.linkedin} onChange={(e) => set({ linkedin: e.target.value })}
          icon={<Globe size={14} />} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="GitHub" placeholder="github.com/priya"
          value={data.github} onChange={(e) => set({ github: e.target.value })}
          icon={<GitFork size={14} />} />
        <Input label="Portfolio" placeholder="priya.dev"
          value={data.portfolio} onChange={(e) => set({ portfolio: e.target.value })}
          icon={<Globe size={14} />} />
      </div>
      <Textarea label="Bio / Summary"
        placeholder="A brief intro about yourself, your interests, and career goals..."
        value={data.bio} onChange={(e) => set({ bio: e.target.value })} rows={3} />
    </Section>
  )
}

function EducationStep({ data, set }: { data: ProfileData; set: (d: Partial<ProfileData>) => void }) {
  return (
    <Section>
      <Input label="College / University" placeholder="IIT Bombay"
        value={data.college} onChange={(e) => set({ college: e.target.value })}
        required icon={<GraduationCap size={14} />} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select label="Degree" value={data.degree}
          onChange={(e) => set({ degree: e.target.value })} required>
          <option value="">Select degree</option>
          {DEGREES.map((d) => <option key={d}>{d}</option>)}
        </Select>
        <Select label="Branch / Major" value={data.branch}
          onChange={(e) => set({ branch: e.target.value })} required>
          <option value="">Select branch</option>
          {BRANCHES.map((b) => <option key={b}>{b}</option>)}
        </Select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select label="Graduation Year" value={data.grad_year}
          onChange={(e) => set({ grad_year: e.target.value })} required>
          <option value="">Select year</option>
          {YEARS.map((y) => <option key={y}>{y}</option>)}
        </Select>
        <Input label="CGPA / Percentage" placeholder="8.5 CGPA or 85%"
          value={data.cgpa} onChange={(e) => set({ cgpa: e.target.value })}
          helper="Out of 10 or as percentage" />
      </div>
      <Textarea label="Certifications & Achievements"
        placeholder="AWS Certified, Google Data Analytics, hackathon wins..."
        value={data.certifications} onChange={(e) => set({ certifications: e.target.value })} rows={3} />
    </Section>
  )
}

function SkillsStep({ data, set }: { data: ProfileData; set: (d: Partial<ProfileData>) => void }) {
  const [custom, setCustom] = useState('')
  const toggle = (s: string) => set({
    skills: data.skills.includes(s) ? data.skills.filter((x) => x !== s) : [...data.skills, s]
  })
  const addCustom = () => {
    const t = custom.trim()
    if (t && !data.skills.includes(t)) { set({ skills: [...data.skills, t] }); setCustom('') }
  }
  return (
    <Section>
      {/* Selected */}
      {data.skills.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2.5">
            Selected ({data.skills.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((s) => (
              <span key={s} className="inline-flex items-center gap-1.5 px-3 py-1.5
                rounded-xl bg-indigo-600 text-white text-xs font-semibold">
                {s}
                <button onClick={() => toggle(s)}
                  className="hover:opacity-70 cursor-pointer transition-opacity">
                  <X size={11} />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Suggestions */}
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2.5">Tap to add</p>
        <div className="flex flex-wrap gap-2">
          {SKILL_SUGGESTIONS.map((s) => (
            <Chip key={s} label={s} active={data.skills.includes(s)} onClick={() => toggle(s)} />
          ))}
        </div>
      </div>

      {/* Custom */}
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Custom skill</p>
        <div className="flex gap-2">
          <input value={custom} onChange={(e) => setCustom(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addCustom()}
            placeholder="e.g. Apache Kafka, LangChain..."
            className="input-dark flex-1" />
          <button onClick={addCustom}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500
              text-white cursor-pointer transition-colors btn-glow">
            <Plus size={16} />
          </button>
        </div>
        <p className="text-xs text-slate-700 mt-1.5">Press Enter or click + to add</p>
      </div>
    </Section>
  )
}

function ExperienceStep({ data, set }: { data: ProfileData; set: (d: Partial<ProfileData>) => void }) {
  const addInternship = () =>
    set({ internships: [...data.internships, { company: '', role: '', duration: '', desc: '' }] })
  const updateIntern  = (i: number, f: string, v: string) => {
    const u = [...data.internships]; u[i] = { ...u[i], [f]: v }; set({ internships: u })
  }
  const removeIntern  = (i: number) => set({ internships: data.internships.filter((_, j) => j !== i) })

  return (
    <div className="space-y-6">
      {/* Internships */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            className="text-sm font-bold text-slate-200">Internships</h3>
          <button onClick={addInternship}
            className="inline-flex items-center gap-1.5 text-xs text-indigo-400
              hover:text-indigo-300 font-semibold cursor-pointer transition-colors">
            <Plus size={13} /> Add
          </button>
        </div>

        {data.internships.length === 0 ? (
          <button onClick={addInternship}
            className="w-full py-8 rounded-2xl border-2 border-dashed border-slate-800
              text-slate-700 hover:border-slate-700 hover:text-slate-500
              transition-all cursor-pointer text-sm flex flex-col items-center gap-2">
            <Briefcase size={22} />
            + Add your first internship
          </button>
        ) : (
          <div className="space-y-3">
            {data.internships.map((intern, i) => (
              <div key={i} className="bg-slate-900 rounded-2xl border border-slate-800 p-4">
                <div className="flex justify-between items-center mb-3">
                  <p className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                    Internship {i + 1}
                  </p>
                  <button onClick={() => removeIntern(i)}
                    className="text-slate-700 hover:text-rose-400 cursor-pointer transition-colors">
                    <X size={14} />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Input placeholder="Company name" value={intern.company}
                    onChange={(e) => updateIntern(i, 'company', e.target.value)} />
                  <Input placeholder="Role / Title" value={intern.role}
                    onChange={(e) => updateIntern(i, 'role', e.target.value)} />
                  <Input placeholder="Duration (e.g. May–Jul 2025)" value={intern.duration}
                    onChange={(e) => updateIntern(i, 'duration', e.target.value)} />
                </div>
                <Textarea className="mt-3" placeholder="What you built / achieved..."
                  value={intern.desc} onChange={(e) => updateIntern(i, 'desc', e.target.value)} rows={2} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Projects */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            className="text-sm font-bold text-slate-200">Projects</h3>
          <button
            onClick={() => set({ projects: [...data.projects, { name: '', tech: '', desc: '', url: '' }] })}
            className="inline-flex items-center gap-1.5 text-xs text-indigo-400
              hover:text-indigo-300 font-semibold cursor-pointer transition-colors">
            <Plus size={13} /> Add
          </button>
        </div>
        <div className="space-y-3">
          {data.projects.map((proj, i) => (
            <div key={i} className="bg-slate-900 rounded-2xl border border-slate-800 p-4">
              <div className="flex justify-between items-center mb-3">
                <p className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                  Project {i + 1}
                </p>
                {data.projects.length > 1 && (
                  <button
                    onClick={() => set({ projects: data.projects.filter((_, j) => j !== i) })}
                    className="text-slate-700 hover:text-rose-400 cursor-pointer transition-colors">
                    <X size={14} />
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input placeholder="Project name" value={proj.name}
                  onChange={(e) => { const p = [...data.projects]; p[i].name = e.target.value; set({ projects: p }) }} />
                <Input placeholder="Tech stack (React, Python...)" value={proj.tech}
                  onChange={(e) => { const p = [...data.projects]; p[i].tech = e.target.value; set({ projects: p }) }} />
                <Input placeholder="GitHub / Live URL" value={proj.url} icon={<Link2 size={13} />}
                  onChange={(e) => { const p = [...data.projects]; p[i].url = e.target.value; set({ projects: p }) }} />
              </div>
              <Textarea className="mt-3" placeholder="What problem did it solve? What was your role?"
                value={proj.desc} rows={2}
                onChange={(e) => { const p = [...data.projects]; p[i].desc = e.target.value; set({ projects: p }) }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function PreferencesStep({ data, set }: { data: ProfileData; set: (d: Partial<ProfileData>) => void }) {
  const toggleRole = (r: string) => set({
    preferred_roles: data.preferred_roles.includes(r)
      ? data.preferred_roles.filter((x) => x !== r) : [...data.preferred_roles, r]
  })
  const toggleLoc = (l: string) => set({
    locations: data.locations.includes(l)
      ? data.locations.filter((x) => x !== l) : [...data.locations, l]
  })
  return (
    <Section>
      <div>
        <p className="text-sm font-medium text-slate-300 mb-2.5">Preferred Roles</p>
        <div className="flex flex-wrap gap-2">
          {ROLES.map((r) => (
            <Chip key={r} label={r} active={data.preferred_roles.includes(r)} onClick={() => toggleRole(r)} />
          ))}
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-slate-300 mb-2.5">Preferred Locations</p>
        <div className="flex flex-wrap gap-2">
          {LOCATIONS.map((l) => (
            <Chip key={l} label={l} active={data.locations.includes(l)} onClick={() => toggleLoc(l)} />
          ))}
        </div>
      </div>
      <Input label="Expected Salary / Stipend" placeholder="e.g. ₹15 LPA or ₹40,000/month"
        value={data.salary_min} onChange={(e) => set({ salary_min: e.target.value })}
        helper="Helps filter relevant opportunities" />

      <label className="flex items-center gap-3 cursor-pointer group">
        <button onClick={() => set({ remote: !data.remote })}
          className={`relative w-11 h-6 rounded-full transition-colors duration-200 cursor-pointer
            ${data.remote ? 'bg-indigo-600' : 'bg-slate-700'}`}>
          <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-200
            ${data.remote ? 'left-6' : 'left-1'}`} />
        </button>
        <div>
          <p className="text-sm font-medium text-slate-300">Open to Remote Work</p>
          <p className="text-xs text-slate-700">Show remote jobs in your feed</p>
        </div>
      </label>
    </Section>
  )
}

// ── Page ─────────────────────────────────────────────────────
export default function ProfilePage() {
  const [step,   setStep]   = useState(0)
  const [data,   setData]   = useState<ProfileData>(INITIAL)
  const [saving, setSaving] = useState(false)
  const [saved,  setSaved]  = useState(false)
  const { toast }           = useToast()

  const update = (partial: Partial<ProfileData>) => setData((d) => ({ ...d, ...partial }))

  const handleSave = async () => {
    setSaving(true)
    await new Promise((r) => setTimeout(r, 800))
    setSaving(false); setSaved(true)
    toast('Profile saved successfully!', 'success')
    setTimeout(() => setSaved(false), 2500)
  }

  const STEP_CONTENT = [
    <PersonalStep    data={data} set={update} />,
    <EducationStep   data={data} set={update} />,
    <SkillsStep      data={data} set={update} />,
    <ExperienceStep  data={data} set={update} />,
    <PreferencesStep data={data} set={update} />,
  ]

  const progress = ((step + 1) / STEPS.length) * 100

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="max-w-3xl mx-auto pt-24 pb-16 px-4">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-1.5 text-xs text-slate-700 mb-2">
            <Link to="/dashboard" className="hover:text-slate-400 cursor-pointer transition-colors">
              Dashboard
            </Link>
            <ChevronRight size={11} />
            <span className="text-slate-500 font-medium">Profile</span>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <h1 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                className="text-2xl font-extrabold text-slate-100">Build Your Profile</h1>
              <p className="text-sm text-slate-600 mt-1">
                A complete profile unlocks personalised job matches and AI resume tailoring.
              </p>
            </div>
            <Button onClick={handleSave} loading={saving}
              variant={saved ? 'secondary' : 'primary'} size="sm"
              className={saved ? '!text-emerald-400 !border-emerald-500/30' : ''}>
              {saved ? <><Check size={13} /> Saved</> : <><Save size={13} /> Save</>}
            </Button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-6">
          <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-indigo-600 to-violet-600 rounded-full
              transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }} />
          </div>
          <p className="text-xs text-slate-700 mt-1.5">Step {step + 1} of {STEPS.length}</p>
        </div>

        {/* Step tabs */}
        <div className="flex gap-1 mb-7 bg-slate-900 rounded-2xl border border-slate-800 p-1.5 overflow-x-auto">
          {STEPS.map(({ id, label, icon: Icon }, i) => (
            <button key={id} onClick={() => setStep(i)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold
                whitespace-nowrap transition-all duration-150 cursor-pointer flex-1 justify-center
                ${step === i
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/50'
                  : i < step
                  ? 'text-emerald-400 hover:bg-slate-800'
                  : 'text-slate-600 hover:bg-slate-800 hover:text-slate-300'
                }`}>
              {i < step
                ? <Check size={12} />
                : <Icon size={12} />
              }
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>

        {/* Step header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20
            text-indigo-400 flex items-center justify-center">
            {(() => { const Icon = STEPS[step].icon; return <Icon size={19} /> })()}
          </div>
          <div>
            <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              className="text-base font-bold text-slate-200">{STEPS[step].label}</h2>
            <p className="text-xs text-slate-600">
              {['Personal details and contact info','Academic background','Technical and soft skills','Internships and projects','Job preferences'][step]}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="fade-up">
          {STEP_CONTENT[step]}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <Button variant="secondary" size="sm"
            onClick={() => setStep((s) => s - 1)} disabled={step === 0}>
            <ChevronLeft size={15} /> Previous
          </Button>
          {step < STEPS.length - 1 ? (
            <Button size="sm" onClick={() => setStep((s) => s + 1)}>
              Next <ChevronRight size={15} />
            </Button>
          ) : (
            <Button size="sm" onClick={handleSave} loading={saving}>
              <Zap size={14} /> Complete Profile
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
