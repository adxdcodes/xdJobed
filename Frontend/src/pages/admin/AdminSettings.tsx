import { useState } from 'react'
import {
  Settings, Save, RefreshCw, Bell, Shield, Database,
  Clock, AlertCircle, CheckCircle, Loader2, Info,
  Globe, Zap, Trash2, Key
} from 'lucide-react'

function SectionCard({ icon: Icon, title, desc, children }: {
  icon: React.ElementType; title: string; desc?: string; children: React.ReactNode
}) {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-800 flex items-start gap-3">
        <div className="w-8 h-8 rounded-xl bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
          <Icon size={16} className="text-indigo-400" />
        </div>
        <div>
          <h2 className="text-sm font-bold text-white" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            {title}
          </h2>
          {desc && <p className="text-xs text-slate-500 mt-0.5">{desc}</p>}
        </div>
      </div>
      <div className="p-5 space-y-4">{children}</div>
    </div>
  )
}

function ToggleRow({ label, sub, enabled, onChange }: {
  label: string; sub?: string; enabled: boolean; onChange: (v: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <div>
        <p className="text-sm font-medium text-slate-300">{label}</p>
        {sub && <p className="text-xs text-slate-600 mt-0.5">{sub}</p>}
      </div>
      <button
        onClick={() => onChange(!enabled)}
        className={`relative w-11 h-6 rounded-full transition-colors duration-200 cursor-pointer flex-shrink-0 ${enabled ? 'bg-indigo-600' : 'bg-slate-700'}`}
      >
        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-200 ${enabled ? 'left-6' : 'left-1'}`} />
      </button>
    </div>
  )
}

function SettingRow({ label, sub, children }: {
  label: string; sub?: string; children: React.ReactNode
}) {
  return (
    <div className="flex items-start justify-between gap-6">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-300">{label}</p>
        {sub && <p className="text-xs text-slate-600 mt-0.5">{sub}</p>}
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  )
}

function NumberInput({ value, onChange, min, max, unit }: {
  value: number; onChange: (v: number) => void; min?: number; max?: number; unit?: string
}) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-20 px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-200 text-right focus:outline-none focus:border-indigo-500 transition-colors"
      />
      {unit && <span className="text-xs text-slate-500">{unit}</span>}
    </div>
  )
}

// ── Page ─────────────────────────────────────────────────────────
export default function AdminSettings() {
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  // Aggregation settings
  const [globalFetchEnabled, setGlobalFetchEnabled] = useState(true)
  const [maxConcurrentFetches, setMaxConcurrentFetches] = useState(3)
  const [requestTimeoutSec, setRequestTimeoutSec] = useState(30)
  const [retryOnFailure, setRetryOnFailure] = useState(true)
  const [maxRetries, setMaxRetries] = useState(2)
  const [retryDelaySec, setRetryDelaySec] = useState(60)

  // Deduplication
  const [dedupEnabled, setDedupEnabled] = useState(true)
  const [dedupStrategy, setDedupStrategy] = useState('title_company_location')
  const [autoExpireJobs, setAutoExpireJobs] = useState(true)
  const [expireAfterDays, setExpireAfterDays] = useState(30)
  const [purgeExpiredDays, setPurgeExpiredDays] = useState(90)

  // Match scoring
  const [matchScoringEnabled, setMatchScoringEnabled] = useState(true)
  const [minMatchScore, setMinMatchScore] = useState(40)
  const [showJobsBelowMin, setShowJobsBelowMin] = useState(false)

  // Notifications
  const [emailAlerts, setEmailAlerts] = useState(true)
  const [alertOnError, setAlertOnError] = useState(true)
  const [alertOnHighErrorRate, setAlertOnHighErrorRate] = useState(true)
  const [errorRateThreshold, setErrorRateThreshold] = useState(10)
  const [dailyDigest, setDailyDigest] = useState(true)
  const [adminEmail, setAdminEmail] = useState('admin@hirepath.com')

  // Security
  const [jwtExpiryHours, setJwtExpiryHours] = useState(24)
  const [maxLoginAttempts, setMaxLoginAttempts] = useState(5)
  const [rateLimitEnabled, setRateLimitEnabled] = useState(true)
  const [rateLimitPerMin, setRateLimitPerMin] = useState(60)

  const handleSave = async () => {
    setSaving(true)
    await new Promise((r) => setTimeout(r, 1000))
    setSaving(false); setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            System Settings
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Configure the aggregation engine, deduplication, and notifications
          </p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-all cursor-pointer disabled:opacity-60 shadow-lg shadow-indigo-900/40"
        >
          {saving ? <Loader2 size={14} className="animate-spin" /> :
           saved  ? <CheckCircle size={14} />  : <Save size={14} />}
          {saved ? 'Saved!' : saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      {/* ── Aggregation Engine ───────────────────── */}
      <SectionCard icon={Globe} title="Aggregation Engine" desc="Controls how Spring Boot fetches jobs from portals">
        <ToggleRow
          label="Enable Global Fetching"
          sub="Master switch — disabling stops ALL portal fetches"
          enabled={globalFetchEnabled}
          onChange={setGlobalFetchEnabled}
        />

        {!globalFetchEnabled && (
          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
            <AlertCircle size={14} className="text-amber-400 flex-shrink-0" />
            <p className="text-xs text-amber-300">All portal fetches are paused. No new jobs will be ingested.</p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
          <div>
            <p className="text-xs text-slate-500 mb-1.5">Max Concurrent Fetches</p>
            <NumberInput value={maxConcurrentFetches} onChange={setMaxConcurrentFetches} min={1} max={10} unit="portals" />
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-1.5">Request Timeout</p>
            <NumberInput value={requestTimeoutSec} onChange={setRequestTimeoutSec} min={5} max={120} unit="seconds" />
          </div>
        </div>

        <div className="border-t border-slate-800 pt-4">
          <ToggleRow
            label="Retry on Failure"
            sub="Automatically retry failed fetches with backoff"
            enabled={retryOnFailure}
            onChange={setRetryOnFailure}
          />
          {retryOnFailure && (
            <div className="grid grid-cols-2 gap-4 mt-3 pl-4">
              <div>
                <p className="text-xs text-slate-500 mb-1.5">Max Retries</p>
                <NumberInput value={maxRetries} onChange={setMaxRetries} min={1} max={5} unit="times" />
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1.5">Retry Delay</p>
                <NumberInput value={retryDelaySec} onChange={setRetryDelaySec} min={30} max={600} unit="seconds" />
              </div>
            </div>
          )}
        </div>
      </SectionCard>

      {/* ── Deduplication ────────────────────────── */}
      <SectionCard icon={Database} title="Deduplication & Expiry" desc="How duplicate and expired jobs are handled">
        <ToggleRow
          label="Enable Deduplication"
          sub="Remove duplicate jobs before saving to database"
          enabled={dedupEnabled}
          onChange={setDedupEnabled}
        />

        {dedupEnabled && (
          <div>
            <p className="text-xs text-slate-500 mb-1.5">Deduplication Strategy</p>
            <select
              value={dedupStrategy}
              onChange={(e) => setDedupStrategy(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              <option value="title_company_location">Title + Company + Location (recommended)</option>
              <option value="title_company">Title + Company only</option>
              <option value="url">Source URL only</option>
              <option value="fuzzy">Fuzzy title match (AI-powered)</option>
            </select>
          </div>
        )}

        <div className="border-t border-slate-800 pt-4">
          <ToggleRow
            label="Auto-Expire Jobs"
            sub="Mark jobs as expired after their deadline passes"
            enabled={autoExpireJobs}
            onChange={setAutoExpireJobs}
          />
          {autoExpireJobs && (
            <div className="grid grid-cols-2 gap-4 mt-3 pl-4">
              <div>
                <p className="text-xs text-slate-500 mb-1.5">Expire After</p>
                <NumberInput value={expireAfterDays} onChange={setExpireAfterDays} min={7} max={90} unit="days" />
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1.5">Purge from DB After</p>
                <NumberInput value={purgeExpiredDays} onChange={setPurgeExpiredDays} min={30} max={365} unit="days" />
              </div>
            </div>
          )}
        </div>

        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-800/60 border border-slate-700/40">
          <Info size={13} className="text-slate-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-slate-600 leading-relaxed">
            Purged jobs are permanently deleted from PostgreSQL. Ensure your Spring Boot
            scheduled task <code className="text-indigo-400">@Scheduled</code> is configured to run nightly.
          </p>
        </div>
      </SectionCard>

      {/* ── Match Scoring ─────────────────────────── */}
      <SectionCard icon={Zap} title="AI Match Scoring" desc="Configure the job-to-profile match algorithm">
        <ToggleRow
          label="Enable Match Scoring"
          sub="Calculate fit score for each job against student profiles"
          enabled={matchScoringEnabled}
          onChange={setMatchScoringEnabled}
        />

        {matchScoringEnabled && (
          <>
            <SettingRow label="Minimum Match Score" sub="Jobs below this threshold are filtered from student feeds">
              <NumberInput value={minMatchScore} onChange={setMinMatchScore} min={0} max={80} unit="%" />
            </SettingRow>

            <ToggleRow
              label="Show Jobs Below Minimum"
              sub="Show low-match jobs with a 'Low Match' label instead of hiding"
              enabled={showJobsBelowMin}
              onChange={setShowJobsBelowMin}
            />
          </>
        )}
      </SectionCard>

      {/* ── Notifications ─────────────────────────── */}
      <SectionCard icon={Bell} title="Admin Notifications" desc="Alerts sent to admin when issues arise">
        <ToggleRow label="Email Alerts Enabled" sub="Send alerts to admin email" enabled={emailAlerts} onChange={setEmailAlerts} />

        {emailAlerts && (
          <>
            <div>
              <p className="text-xs text-slate-500 mb-1.5">Admin Email</p>
              <input
                type="email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-200 font-mono focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            <div className="border-t border-slate-800 pt-4 space-y-3">
              <ToggleRow label="Alert on Portal Error" sub="Email when a portal fetch fails" enabled={alertOnError} onChange={setAlertOnError} />
              <ToggleRow label="Alert on High Error Rate" sub="Email when error rate exceeds threshold" enabled={alertOnHighErrorRate} onChange={setAlertOnHighErrorRate} />

              {alertOnHighErrorRate && (
                <div className="pl-4">
                  <p className="text-xs text-slate-500 mb-1.5">Error Rate Threshold</p>
                  <NumberInput value={errorRateThreshold} onChange={setErrorRateThreshold} min={5} max={50} unit="%" />
                </div>
              )}

              <ToggleRow label="Daily Digest" sub="Summary email of yesterday's fetch activity" enabled={dailyDigest} onChange={setDailyDigest} />
            </div>
          </>
        )}
      </SectionCard>

      {/* ── Security ──────────────────────────────── */}
      <SectionCard icon={Shield} title="Security" desc="JWT configuration and rate limiting (Spring Security)">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-slate-500 mb-1.5">JWT Token Expiry</p>
            <NumberInput value={jwtExpiryHours} onChange={setJwtExpiryHours} min={1} max={720} unit="hours" />
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-1.5">Max Login Attempts</p>
            <NumberInput value={maxLoginAttempts} onChange={setMaxLoginAttempts} min={3} max={20} unit="attempts" />
          </div>
        </div>

        <div className="border-t border-slate-800 pt-4">
          <ToggleRow label="Rate Limiting" sub="Limit API requests per user per minute" enabled={rateLimitEnabled} onChange={setRateLimitEnabled} />
          {rateLimitEnabled && (
            <div className="mt-3 pl-4">
              <p className="text-xs text-slate-500 mb-1.5">Request Limit</p>
              <NumberInput value={rateLimitPerMin} onChange={setRateLimitPerMin} min={10} max={300} unit="req/min" />
            </div>
          )}
        </div>

        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-800/60 border border-slate-700/40">
          <Key size={13} className="text-slate-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-slate-600 leading-relaxed">
            JWT secret key and DB password are managed via Spring Boot's
            <code className="text-indigo-400 mx-1">application.yml</code> environment variables
            — not stored here.
          </p>
        </div>
      </SectionCard>

      {/* Danger zone */}
      <div className="bg-slate-900 rounded-2xl border border-rose-500/20 overflow-hidden">
        <div className="px-5 py-4 border-b border-rose-500/20">
          <h2 className="text-sm font-bold text-rose-400" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Danger Zone
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">Irreversible actions — proceed carefully</p>
        </div>
        <div className="p-5 space-y-3">
          {[
            { label: 'Flush All Expired Jobs',    sub: 'Permanently delete all jobs past their deadline from the database', btn: 'Flush' },
            { label: 'Reset All Portal Errors',   sub: 'Clear error state for all portals and re-enable their schedules',   btn: 'Reset' },
            { label: 'Purge Full Jobs Database',  sub: 'Delete ALL jobs and re-run full aggregation from scratch',           btn: 'Purge', danger: true },
          ].map(({ label, sub, btn, danger }) => (
            <div key={label} className="flex items-center justify-between gap-4 py-2 border-b border-slate-800 last:border-0">
              <div>
                <p className="text-sm font-medium text-slate-300">{label}</p>
                <p className="text-xs text-slate-600 mt-0.5">{sub}</p>
              </div>
              <button className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer flex-shrink-0 ${
                danger
                  ? 'border-rose-500/40 text-rose-400 hover:bg-rose-500/10'
                  : 'border-slate-700 text-slate-400 hover:text-white hover:border-slate-500'
              }`}>
                {danger && <Trash2 size={12} />}
                {btn}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom save */}
      <div className="flex justify-end pb-6">
        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-all cursor-pointer disabled:opacity-60 shadow-xl shadow-indigo-900/40"
        >
          {saving ? <Loader2 size={15} className="animate-spin" /> :
           saved  ? <CheckCircle size={15} />  : <Save size={15} />}
          {saved ? 'All changes saved!' : saving ? 'Saving...' : 'Save All Settings'}
        </button>
      </div>
    </div>
  )
}
