import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Save, TestTube2, ChevronRight, Plus, X,
  AlertCircle, CheckCircle, Info, Eye, EyeOff, Loader2
} from 'lucide-react'
import {
  MOCK_PORTALS, PORTAL_TYPES, AUTH_METHODS, FREQUENCIES,
  OUR_FIELDS, type PortalEndpoint, type PortalType,
  type AuthMethod, type FetchFrequency
} from '../../lib/adminMockData'

// ── Shared Field Components ───────────────────────────────────────
function FieldGroup({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-slate-300">{label}</label>
        {hint && <span className="text-[11px] text-slate-600">{hint}</span>}
      </div>
      {children}
    </div>
  )
}

function TextInput({
  value, onChange, placeholder, mono, type = 'text',
}: {
  value: string; onChange: (v: string) => void
  placeholder?: string; mono?: boolean; type?: string
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors ${mono ? 'font-mono' : ''}`}
    />
  )
}

function SelectInput<T extends string>({
  value, onChange, options,
}: {
  value: T
  onChange: (v: T) => void
  options: { value: T; label: string; desc?: string }[]
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as T)}
      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer transition-colors"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  )
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
      <div className="px-5 py-3.5 border-b border-slate-800 bg-slate-800/40">
        <h2 className="text-sm font-bold text-slate-200" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
          {title}
        </h2>
      </div>
      <div className="p-5 space-y-4">{children}</div>
    </div>
  )
}

// ── Default form state ────────────────────────────────────────────
const DEFAULT_FORM: Omit<PortalEndpoint, 'id' | 'totalJobsFetched' | 'newJobsLastRun' | 'errorRate' | 'avgResponseMs' | 'lastFetched' | 'nextFetch' | 'createdAt' | 'updatedAt'> = {
  name: '',
  baseUrl: '',
  type: 'api',
  status: 'pending',
  authMethod: 'none',
  apiKey: '',
  frequency: 'daily',
  tags: [],
  locations: [],
  fieldMapping: {},
  filters: {},
  headers: {},
  notes: '',
}

// ── Page ─────────────────────────────────────────────────────────
export default function AdminPortalForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id && id !== 'new')

  const existing = isEdit ? MOCK_PORTALS.find((p) => p.id === id) : null

  const [form, setForm] = useState({ ...DEFAULT_FORM, ...(existing || {}) })
  const [showKey, setShowKey] = useState(false)
  const [testStatus, setTestStatus] = useState<'idle' | 'loading' | 'ok' | 'fail'>('idle')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Field mapping state
  const [mappingFrom, setMappingFrom] = useState('')
  const [mappingTo, setMappingTo] = useState('')

  // Tags / locations input
  const [tagInput, setTagInput] = useState('')
  const [locationInput, setLocationInput] = useState('')

  // Headers input
  const [headerKey, setHeaderKey] = useState('')
  const [headerValue, setHeaderValue] = useState('')

  // Filter keywords
  const [includeKeyword, setIncludeKeyword] = useState('')
  const [excludeKeyword, setExcludeKeyword] = useState('')

  const set = (field: string, val: unknown) =>
    setForm((f) => ({ ...f, [field]: val }))

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!form.name.trim()) errs.name = 'Portal name is required'
    if (!form.baseUrl.trim()) errs.baseUrl = 'Endpoint URL is required'
    if (form.baseUrl && !form.baseUrl.startsWith('http')) errs.baseUrl = 'Must be a valid URL (https://...)'
    return errs
  }

  const handleSave = async () => {
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSaving(true)
    await new Promise((r) => setTimeout(r, 900))
    setSaving(false); setSaved(true)
    setTimeout(() => navigate('/admin/portals'), 1200)
  }

  const handleTest = async () => {
    setTestStatus('loading')
    await new Promise((r) => setTimeout(r, 1800))
    setTestStatus(Math.random() > 0.3 ? 'ok' : 'fail')
    setTimeout(() => setTestStatus('idle'), 4000)
  }

  const addMapping = () => {
    if (mappingFrom && mappingTo) {
      set('fieldMapping', { ...form.fieldMapping, [mappingFrom]: mappingTo })
      setMappingFrom(''); setMappingTo('')
    }
  }

  const removeMapping = (key: string) => {
    const next = { ...form.fieldMapping }
    delete next[key]
    set('fieldMapping', next)
  }

  const addHeader = () => {
    if (headerKey && headerValue) {
      set('headers', { ...form.headers, [headerKey]: headerValue })
      setHeaderKey(''); setHeaderValue('')
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link to="/admin/portals" className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer">
          <ArrowLeft size={18} />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-2 text-xs text-slate-600 mb-1">
            <Link to="/admin/portals" className="hover:text-slate-400 cursor-pointer">Portals</Link>
            <ChevronRight size={11} />
            <span className="text-slate-400">{isEdit ? 'Edit Portal' : 'New Portal'}</span>
          </div>
          <h1 className="text-xl font-extrabold text-white" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            {isEdit ? `Editing: ${form.name || 'Portal'}` : 'Add New Portal Endpoint'}
          </h1>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleTest}
            disabled={testStatus === 'loading' || !form.baseUrl}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-700 bg-slate-800 text-sm font-medium text-slate-300 hover:text-white hover:border-slate-600 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {testStatus === 'loading' ? (
              <><Loader2 size={14} className="animate-spin" /> Testing...</>
            ) : testStatus === 'ok' ? (
              <><CheckCircle size={14} className="text-emerald-400" /> Connected</>
            ) : testStatus === 'fail' ? (
              <><AlertCircle size={14} className="text-rose-400" /> Failed</>
            ) : (
              <><TestTube2 size={14} /> Test Connection</>
            )}
          </button>

          <button
            onClick={handleSave}
            disabled={saving || saved}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-all cursor-pointer disabled:opacity-60 shadow-lg shadow-indigo-900/40"
          >
            {saving ? (
              <><Loader2 size={14} className="animate-spin" /> Saving...</>
            ) : saved ? (
              <><CheckCircle size={14} /> Saved!</>
            ) : (
              <><Save size={14} /> {isEdit ? 'Save Changes' : 'Create Portal'}</>
            )}
          </button>
        </div>
      </div>

      {/* ── Section 1: Basic Info ─────────────────── */}
      <SectionCard title="Basic Information">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldGroup label="Portal Name" hint="required">
            <TextInput
              value={form.name}
              onChange={(v) => { set('name', v); setErrors((e) => ({ ...e, name: '' })) }}
              placeholder="e.g. LinkedIn Jobs API"
            />
            {errors.name && <p className="text-xs text-rose-400 mt-1">{errors.name}</p>}
          </FieldGroup>

          <FieldGroup label="Portal Type">
            <SelectInput value={form.type} onChange={(v) => set('type', v)} options={PORTAL_TYPES} />
          </FieldGroup>
        </div>

        <FieldGroup label="Endpoint URL" hint="required">
          <TextInput
            value={form.baseUrl}
            onChange={(v) => { set('baseUrl', v); setErrors((e) => ({ ...e, baseUrl: '' })) }}
            placeholder="https://api.example.com/v1/jobs"
            mono
          />
          {errors.baseUrl && <p className="text-xs text-rose-400 mt-1">{errors.baseUrl}</p>}
        </FieldGroup>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldGroup label="Fetch Frequency">
            <SelectInput value={form.frequency} onChange={(v) => set('frequency', v)} options={FREQUENCIES} />
          </FieldGroup>

          <FieldGroup label="Status">
            <SelectInput
              value={form.status}
              onChange={(v) => set('status', v)}
              options={[
                { value: 'active', label: 'Active — fetch on schedule' },
                { value: 'paused', label: 'Paused — skip fetching' },
                { value: 'pending', label: 'Pending — not yet started' },
              ]}
            />
          </FieldGroup>
        </div>

        <FieldGroup label="Notes" hint="optional">
          <textarea
            value={form.notes}
            onChange={(e) => set('notes', e.target.value)}
            placeholder="Any notes about rate limits, API quirks, token renewal, etc."
            rows={2}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 resize-none transition-colors"
          />
        </FieldGroup>
      </SectionCard>

      {/* ── Section 2: Authentication ─────────────── */}
      <SectionCard title="Authentication">
        <FieldGroup label="Auth Method">
          <SelectInput value={form.authMethod} onChange={(v) => set('authMethod', v)} options={AUTH_METHODS} />
        </FieldGroup>

        {(form.authMethod === 'api_key' || form.authMethod === 'basic') && (
          <FieldGroup
            label={form.authMethod === 'api_key' ? 'API Key / Token' : 'Password'}
            hint="stored encrypted"
          >
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={form.apiKey || ''}
                onChange={(e) => set('apiKey', e.target.value)}
                placeholder={form.authMethod === 'api_key' ? 'sk-...' : 'password'}
                className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-200 font-mono placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <button
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer"
              >
                {showKey ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </FieldGroup>
        )}

        {form.authMethod === 'oauth2' && (
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/20">
            <Info size={14} className="text-blue-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-blue-300">
              OAuth 2.0 flow will be initiated when you first test the connection.
              Token refresh is handled automatically by the Spring Boot scheduler.
            </p>
          </div>
        )}

        {/* Custom headers */}
        <div>
          <p className="text-sm font-medium text-slate-300 mb-2">Custom HTTP Headers</p>
          {Object.entries(form.headers || {}).length > 0 && (
            <div className="space-y-1.5 mb-3">
              {Object.entries(form.headers || {}).map(([k, v]) => (
                <div key={k} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700">
                  <code className="text-xs text-indigo-300 flex-1">{k}</code>
                  <span className="text-slate-600">:</span>
                  <code className="text-xs text-slate-400 flex-1 truncate">{String(v)}</code>
                  <button
                    onClick={() => {
                      const next = { ...form.headers }
                      delete next[k]
                      set('headers', next)
                    }}
                    className="text-slate-600 hover:text-rose-400 cursor-pointer"
                  >
                    <X size={13} />
                  </button>
                </div>
              ))}
            </div>
          )}
          <div className="flex gap-2">
            <input
              value={headerKey}
              onChange={(e) => setHeaderKey(e.target.value)}
              placeholder="X-Header-Name"
              className="flex-1 px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-300 font-mono placeholder-slate-600 focus:outline-none focus:border-indigo-500"
            />
            <input
              value={headerValue}
              onChange={(e) => setHeaderValue(e.target.value)}
              placeholder="value"
              onKeyDown={(e) => e.key === 'Enter' && addHeader()}
              className="flex-1 px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-300 font-mono placeholder-slate-600 focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={addHeader}
              className="px-3 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-300 cursor-pointer transition-colors"
            >
              <Plus size={15} />
            </button>
          </div>
        </div>
      </SectionCard>

      {/* ── Section 3: Field Mapping ──────────────── */}
      <SectionCard title="Field Mapping">
        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/50 mb-2">
          <Info size={14} className="text-slate-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-slate-500 leading-relaxed">
            Map the portal's field names to HirePath's standard fields.
            Spring Boot uses these mappings to normalize data during ingestion.
            Leave blank to use our default auto-detection.
          </p>
        </div>

        {Object.keys(form.fieldMapping).length > 0 && (
          <div className="space-y-1.5 mb-3">
            <div className="grid grid-cols-[1fr_auto_1fr_auto] gap-2 text-[11px] font-semibold text-slate-600 uppercase tracking-wide px-1 mb-1">
              <span>Their field</span><span />
              <span>Our field</span><span />
            </div>
            {Object.entries(form.fieldMapping).map(([from, to]) => (
              <div key={from} className="grid grid-cols-[1fr_auto_1fr_auto] gap-2 items-center">
                <div className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-700">
                  <code className="text-xs text-amber-300">{from}</code>
                </div>
                <ChevronRight size={13} className="text-slate-600" />
                <div className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-700">
                  <code className="text-xs text-indigo-300">{to}</code>
                </div>
                <button onClick={() => removeMapping(from)} className="text-slate-600 hover:text-rose-400 cursor-pointer p-1">
                  <X size={13} />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-[1fr_auto_1fr_auto] gap-2 items-end">
          <div>
            <p className="text-xs text-slate-600 mb-1.5">Their field name</p>
            <input
              value={mappingFrom}
              onChange={(e) => setMappingFrom(e.target.value)}
              placeholder="jobTitle"
              className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-300 font-mono placeholder-slate-600 focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div className="pb-2"><ChevronRight size={14} className="text-slate-600" /></div>
          <div>
            <p className="text-xs text-slate-600 mb-1.5">Our field</p>
            <select
              value={mappingTo}
              onChange={(e) => setMappingTo(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              <option value="">Select field</option>
              {OUR_FIELDS.map((f) => <option key={f}>{f}</option>)}
            </select>
          </div>
          <button
            onClick={addMapping}
            className="mb-0 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer transition-colors"
          >
            <Plus size={15} />
          </button>
        </div>
      </SectionCard>

      {/* ── Section 4: Filters ────────────────────── */}
      <SectionCard title="Ingestion Filters">
        <p className="text-xs text-slate-600 -mt-1">
          Applied server-side during fetch. Jobs not matching are discarded before storage.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Include keywords */}
          <div>
            <p className="text-sm font-medium text-slate-300 mb-2">Include Keywords</p>
            <div className="flex flex-wrap gap-1.5 min-h-9 p-2 rounded-xl bg-slate-800 border border-slate-700 mb-2">
              {(form.filters.keywords || []).map((kw) => (
                <span key={kw} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-indigo-600/20 text-indigo-300 text-xs">
                  {kw}
                  <button onClick={() => set('filters', { ...form.filters, keywords: form.filters.keywords?.filter((k) => k !== kw) })} className="cursor-pointer hover:text-white">
                    <X size={10} />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={includeKeyword}
                onChange={(e) => setIncludeKeyword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && includeKeyword.trim()) {
                    set('filters', { ...form.filters, keywords: [...(form.filters.keywords || []), includeKeyword.trim()] })
                    setIncludeKeyword('')
                  }
                }}
                placeholder="fresher, entry-level..."
                className="flex-1 px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <p className="text-[11px] text-slate-600 mt-1">Press Enter to add</p>
          </div>

          {/* Exclude keywords */}
          <div>
            <p className="text-sm font-medium text-slate-300 mb-2">Exclude Keywords</p>
            <div className="flex flex-wrap gap-1.5 min-h-9 p-2 rounded-xl bg-slate-800 border border-slate-700 mb-2">
              {(form.filters.excludeKeywords || []).map((kw) => (
                <span key={kw} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-rose-600/20 text-rose-300 text-xs">
                  {kw}
                  <button onClick={() => set('filters', { ...form.filters, excludeKeywords: form.filters.excludeKeywords?.filter((k) => k !== kw) })} className="cursor-pointer hover:text-white">
                    <X size={10} />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={excludeKeyword}
                onChange={(e) => setExcludeKeyword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && excludeKeyword.trim()) {
                    set('filters', { ...form.filters, excludeKeywords: [...(form.filters.excludeKeywords || []), excludeKeyword.trim()] })
                    setExcludeKeyword('')
                  }
                }}
                placeholder="senior, manager, 5+ years..."
                className="flex-1 px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <p className="text-[11px] text-slate-600 mt-1">Press Enter to add</p>
          </div>
        </div>

        {/* Tags */}
        <div>
          <p className="text-sm font-medium text-slate-300 mb-2">Category Tags</p>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {form.tags.map((t) => (
              <span key={t} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-violet-600/20 text-violet-300 text-xs font-medium border border-violet-500/20">
                {t}
                <button onClick={() => set('tags', form.tags.filter((x) => x !== t))} className="cursor-pointer hover:text-white"><X size={10} /></button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && tagInput.trim()) {
                  set('tags', [...form.tags, tagInput.trim()])
                  setTagInput('')
                }
              }}
              placeholder="tech, design, finance..."
              className="flex-1 px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Locations */}
        <div>
          <p className="text-sm font-medium text-slate-300 mb-2">Coverage Locations</p>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {form.locations.map((l) => (
              <span key={l} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-600/20 text-emerald-300 text-xs font-medium border border-emerald-500/20">
                {l}
                <button onClick={() => set('locations', form.locations.filter((x) => x !== l))} className="cursor-pointer hover:text-white"><X size={10} /></button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={locationInput}
              onChange={(e) => setLocationInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && locationInput.trim()) {
                  set('locations', [...form.locations, locationInput.trim()])
                  setLocationInput('')
                }
              }}
              placeholder="Bangalore, Remote, Pan India..."
              className="flex-1 px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
      </SectionCard>

      {/* Bottom save bar */}
      <div className="flex items-center justify-between py-4 border-t border-slate-800">
        <Link to="/admin/portals" className="text-sm text-slate-500 hover:text-white cursor-pointer transition-colors">
          Cancel
        </Link>
        <div className="flex items-center gap-3">
          <button
            onClick={handleTest}
            disabled={testStatus === 'loading' || !form.baseUrl}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-sm font-medium text-slate-300 hover:text-white hover:border-slate-600 transition-all cursor-pointer disabled:opacity-40"
          >
            <TestTube2 size={14} /> Test Connection
          </button>
          <button
            onClick={handleSave}
            disabled={saving || saved}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-all cursor-pointer disabled:opacity-60 shadow-lg shadow-indigo-900/40"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            {saved ? 'Saved!' : isEdit ? 'Save Changes' : 'Create Portal'}
          </button>
        </div>
      </div>
    </div>
  )
}
