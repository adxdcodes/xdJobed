// ── Portal Sources ───────────────────────────────────────────────
export type PortalType = 'api' | 'rss' | 'scraper' | 'webhook'
export type PortalStatus = 'active' | 'paused' | 'error' | 'pending'
export type AuthMethod = 'none' | 'api_key' | 'oauth2' | 'basic'
export type FetchFrequency = 'realtime' | 'hourly' | 'every_6h' | 'daily' | 'weekly'

export interface PortalEndpoint {
  id: string
  name: string
  baseUrl: string
  type: PortalType
  status: PortalStatus
  authMethod: AuthMethod
  apiKey?: string
  frequency: FetchFrequency
  lastFetched: string | null
  nextFetch: string | null
  totalJobsFetched: number
  newJobsLastRun: number
  errorRate: number
  avgResponseMs: number
  tags: string[]           // categories this portal covers
  locations: string[]      // regions this portal covers
  fieldMapping: Record<string, string>   // portal field → our field
  filters: {               // what to filter during ingestion
    jobTypes?: string[]
    minSalary?: number
    keywords?: string[]
    excludeKeywords?: string[]
  }
  headers?: Record<string, string>
  notes?: string
  createdAt: string
  updatedAt: string
}

export const MOCK_PORTALS: PortalEndpoint[] = [
  {
    id: 'p1',
    name: 'LinkedIn Jobs API',
    baseUrl: 'https://api.linkedin.com/v2/jobSearch',
    type: 'api',
    status: 'active',
    authMethod: 'oauth2',
    frequency: 'every_6h',
    lastFetched: '2026-06-11T03:00:00Z',
    nextFetch: '2026-06-11T09:00:00Z',
    totalJobsFetched: 48200,
    newJobsLastRun: 312,
    errorRate: 0.8,
    avgResponseMs: 420,
    tags: ['tech', 'marketing', 'finance', 'engineering'],
    locations: ['Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Remote'],
    fieldMapping: { jobPostingId: 'id', title: 'title', companyName: 'company', locationName: 'location' },
    filters: { jobTypes: ['Full-time', 'Internship'], keywords: ['fresher', 'entry-level', 'new grad'] },
    notes: 'Requires OAuth2 token refresh every 60 days.',
    createdAt: '2026-01-10T00:00:00Z',
    updatedAt: '2026-06-01T12:00:00Z',
  },
  {
    id: 'p2',
    name: 'Indeed Job Feed (RSS)',
    baseUrl: 'https://www.indeed.com/rss?q=fresher+engineer&l=india',
    type: 'rss',
    status: 'active',
    authMethod: 'none',
    frequency: 'hourly',
    lastFetched: '2026-06-11T05:00:00Z',
    nextFetch: '2026-06-11T06:00:00Z',
    totalJobsFetched: 31540,
    newJobsLastRun: 85,
    errorRate: 1.2,
    avgResponseMs: 210,
    tags: ['tech', 'bpo', 'engineering'],
    locations: ['Pan India', 'Remote'],
    fieldMapping: { title: 'title', link: 'source_url', description: 'description', pubDate: 'posted_at' },
    filters: { excludeKeywords: ['senior', '5+ years', '10+ years'] },
    notes: 'RSS feed, no auth needed. Parse XML manually.',
    createdAt: '2026-01-15T00:00:00Z',
    updatedAt: '2026-05-20T10:00:00Z',
  },
  {
    id: 'p3',
    name: 'Naukri.com Scraper',
    baseUrl: 'https://www.naukri.com/jobapi/v3/search?noOfResults=50&freshness=3',
    type: 'scraper',
    status: 'error',
    authMethod: 'api_key',
    apiKey: '***hidden***',
    frequency: 'daily',
    lastFetched: '2026-06-10T22:00:00Z',
    nextFetch: '2026-06-11T22:00:00Z',
    totalJobsFetched: 22100,
    newJobsLastRun: 0,
    errorRate: 34.2,
    avgResponseMs: 1850,
    tags: ['tech', 'engineering', 'management'],
    locations: ['Bangalore', 'Pune', 'Chennai', 'Noida'],
    fieldMapping: { jobId: 'id', jobTitle: 'title', companyName: 'company', placeholders: 'location' },
    filters: { jobTypes: ['Full-time', 'Internship'] },
    notes: 'Naukri API started blocking. Need to rotate User-Agent or switch to official partner API.',
    createdAt: '2026-02-01T00:00:00Z',
    updatedAt: '2026-06-11T00:00:00Z',
  },
  {
    id: 'p4',
    name: 'Internshala API',
    baseUrl: 'https://internshala.com/api/v1/internships',
    type: 'api',
    status: 'active',
    authMethod: 'api_key',
    apiKey: '***hidden***',
    frequency: 'every_6h',
    lastFetched: '2026-06-11T04:00:00Z',
    nextFetch: '2026-06-11T10:00:00Z',
    totalJobsFetched: 18900,
    newJobsLastRun: 148,
    errorRate: 0.3,
    avgResponseMs: 330,
    tags: ['internship', 'part-time', 'tech', 'design'],
    locations: ['Remote', 'Pan India'],
    fieldMapping: { id: 'id', title: 'title', company_name: 'company', city: 'location', stipend: 'salary' },
    filters: { jobTypes: ['Internship'] },
    notes: 'Official partner API. Very reliable.',
    createdAt: '2026-01-20T00:00:00Z',
    updatedAt: '2026-04-10T08:00:00Z',
  },
  {
    id: 'p5',
    name: 'Wellfound (AngelList) API',
    baseUrl: 'https://api.wellfound.com/v1/jobs',
    type: 'api',
    status: 'paused',
    authMethod: 'oauth2',
    frequency: 'daily',
    lastFetched: '2026-06-05T10:00:00Z',
    nextFetch: null,
    totalJobsFetched: 8340,
    newJobsLastRun: 0,
    errorRate: 0,
    avgResponseMs: 510,
    tags: ['startup', 'tech', 'equity'],
    locations: ['Bangalore', 'Remote'],
    fieldMapping: { id: 'id', role: 'title', startup_name: 'company', location_names: 'location' },
    filters: {},
    notes: 'Paused — OAuth token expired. Renew from Wellfound developer portal.',
    createdAt: '2026-03-01T00:00:00Z',
    updatedAt: '2026-06-05T10:00:00Z',
  },
  {
    id: 'p6',
    name: 'Google Careers Scraper',
    baseUrl: 'https://careers.google.com/api/jobs/results/?company=GOOGLE&employment_type=INTERN,FULL_TIME',
    type: 'scraper',
    status: 'active',
    authMethod: 'none',
    frequency: 'daily',
    lastFetched: '2026-06-11T01:00:00Z',
    nextFetch: '2026-06-12T01:00:00Z',
    totalJobsFetched: 4120,
    newJobsLastRun: 6,
    errorRate: 2.1,
    avgResponseMs: 780,
    tags: ['tech', 'engineering', 'research'],
    locations: ['Hyderabad', 'Bangalore', 'Remote'],
    fieldMapping: { id: 'id', title: 'title', company_name: 'company', locations: 'location' },
    filters: { keywords: ['India', 'Bangalore', 'Hyderabad'] },
    notes: 'Direct company career page. Monitor for DOM changes.',
    createdAt: '2026-02-15T00:00:00Z',
    updatedAt: '2026-05-30T00:00:00Z',
  },
]

// ── Fetch Run Logs ─────────────────────────────────────────────
export type LogLevel = 'success' | 'warning' | 'error' | 'info'

export interface FetchLog {
  id: string
  portalId: string
  portalName: string
  startedAt: string
  completedAt: string | null
  status: LogLevel
  jobsFetched: number
  jobsAdded: number
  jobsDuplicate: number
  jobsRejected: number
  errorMessage?: string
  durationMs: number
}

export const MOCK_LOGS: FetchLog[] = [
  { id: 'l1', portalId: 'p1', portalName: 'LinkedIn Jobs API', startedAt: '2026-06-11T03:00:00Z', completedAt: '2026-06-11T03:00:25Z', status: 'success', jobsFetched: 312, jobsAdded: 189, jobsDuplicate: 120, jobsRejected: 3, durationMs: 25000 },
  { id: 'l2', portalId: 'p2', portalName: 'Indeed Job Feed (RSS)', startedAt: '2026-06-11T05:00:00Z', completedAt: '2026-06-11T05:00:08Z', status: 'success', jobsFetched: 85, jobsAdded: 42, jobsDuplicate: 43, jobsRejected: 0, durationMs: 8200 },
  { id: 'l3', portalId: 'p3', portalName: 'Naukri.com Scraper', startedAt: '2026-06-11T04:00:00Z', completedAt: '2026-06-11T04:00:03Z', status: 'error', jobsFetched: 0, jobsAdded: 0, jobsDuplicate: 0, jobsRejected: 0, errorMessage: 'HTTP 429 Too Many Requests — IP blocked. Rotate proxy or reduce frequency.', durationMs: 3100 },
  { id: 'l4', portalId: 'p4', portalName: 'Internshala API', startedAt: '2026-06-11T04:00:00Z', completedAt: '2026-06-11T04:00:18Z', status: 'success', jobsFetched: 148, jobsAdded: 98, jobsDuplicate: 50, jobsRejected: 0, durationMs: 18000 },
  { id: 'l5', portalId: 'p6', portalName: 'Google Careers Scraper', startedAt: '2026-06-11T01:00:00Z', completedAt: '2026-06-11T01:00:31Z', status: 'warning', jobsFetched: 6, jobsAdded: 4, jobsDuplicate: 2, jobsRejected: 0, errorMessage: 'Response schema changed for salary field — using fallback.', durationMs: 31000 },
  { id: 'l6', portalId: 'p1', portalName: 'LinkedIn Jobs API', startedAt: '2026-06-10T21:00:00Z', completedAt: '2026-06-10T21:00:22Z', status: 'success', jobsFetched: 290, jobsAdded: 175, jobsDuplicate: 113, jobsRejected: 2, durationMs: 22000 },
]

// ── Admin Stats ─────────────────────────────────────────────────
export const ADMIN_STATS = {
  totalJobs: 52840,
  activePortals: 4,
  portalsWithErrors: 1,
  portalspaused: 1,
  jobsAddedToday: 643,
  duplicatesRemovedToday: 328,
  totalUsers: 3842,
  newUsersToday: 47,
  avgFetchSuccessRate: 96.4,
}

// ── Portal Field Options ────────────────────────────────────────
export const PORTAL_TYPES: { value: PortalType; label: string; desc: string }[] = [
  { value: 'api', label: 'REST API', desc: 'JSON/XML REST endpoint with official access' },
  { value: 'rss', label: 'RSS / Atom Feed', desc: 'Standard RSS or Atom XML feed URL' },
  { value: 'scraper', label: 'Web Scraper', desc: 'HTML page scraping via headless browser' },
  { value: 'webhook', label: 'Webhook (Push)', desc: 'Portal pushes jobs to our endpoint' },
]

export const AUTH_METHODS: { value: AuthMethod; label: string }[] = [
  { value: 'none', label: 'No Auth (Public)' },
  { value: 'api_key', label: 'API Key / Token' },
  { value: 'oauth2', label: 'OAuth 2.0' },
  { value: 'basic', label: 'Basic Auth (user/pass)' },
]

export const FREQUENCIES: { value: FetchFrequency; label: string }[] = [
  { value: 'realtime', label: 'Realtime (Webhook)' },
  { value: 'hourly', label: 'Every Hour' },
  { value: 'every_6h', label: 'Every 6 Hours' },
  { value: 'daily', label: 'Once Daily' },
  { value: 'weekly', label: 'Once Weekly' },
]

export const OUR_FIELDS = ['id', 'title', 'company', 'location', 'job_type', 'salary', 'description', 'requirements', 'tags', 'source_url', 'posted_at', 'deadline']
