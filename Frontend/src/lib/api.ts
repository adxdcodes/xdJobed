/**
 * API Client for HirePath Frontend
 * Calls Spring Boot backend only (no Supabase auth)
 */

const API_BASE = (() => {
  const env = (window as any).__VITE_ENV_API_URL__ || import.meta.env.VITE_API_URL
  return (env || 'http://localhost:8080') + '/api'
})()

// Store JWT token in localStorage
const getToken = () => localStorage.getItem('token')
const setToken = (token: string) => localStorage.setItem('token', token)
const clearToken = () => localStorage.removeItem('token')

// Generic HTTP request helper
async function request<T>(
  method: string,
  endpoint: string,
  body?: object
): Promise<T> {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  }

  const token = getToken()
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({})) as any
    throw new Error(error.message || `API Error: ${response.status}`)
  }

  return response.json()
}

// ─────────────────────────────────────────────────────────────────
// Auth Endpoints
// ─────────────────────────────────────────────────────────────────

export interface AuthResponse {
  user: {
    id: string
    email: string
    full_name?: string
  }
  token: string
}

export const authApi = {
  register: async (data: {
    email: string
    password: string
    full_name: string
  }): Promise<AuthResponse> => {
    const res = await request<AuthResponse>('POST', '/auth/register', data)
    setToken(res.token)
    return res
  },

  login: async (email: string, password: string): Promise<AuthResponse> => {
    const res = await request<AuthResponse>('POST', '/auth/login', {
      email,
      password,
    })
    setToken(res.token)
    return res
  },

  logout: async () => {
    await request('POST', '/auth/logout', {})
    clearToken()
  },

  refresh: async (): Promise<{ token: string }> => {
    const res = await request<{ token: string }>('POST', '/auth/refresh', {})
    setToken(res.token)
    return res
  },

  getCurrentUser: async () => {
    return request<AuthResponse['user']>('GET', '/auth/me')
  },
}

// ─────────────────────────────────────────────────────────────────
// Profile Endpoints
// ─────────────────────────────────────────────────────────────────

export interface Profile {
  id: string
  email: string
  full_name: string
  avatar_url?: string
  degree?: string
  branch?: string
  college?: string
  graduation_year?: number
  cgpa?: string
  skills: string[]
  bio?: string
  location?: string
  linkedin_url?: string
  github_url?: string
  portfolio_url?: string
  resume_url?: string
  updated_at: string
}

export const profileApi = {
  get: async (): Promise<Profile> => {
    return request<Profile>('GET', '/profile')
  },

  update: async (data: Partial<Profile>): Promise<Profile> => {
    return request<Profile>('PUT', '/profile', data)
  },

  updateSkills: async (skills: string[]): Promise<Profile> => {
    return request<Profile>('PUT', '/profile/skills', { skills })
  },

  addInternship: async (data: {
    company: string
    role: string
    duration: string
    description: string
  }) => {
    return request('POST', '/profile/internship', data)
  },

  addProject: async (data: {
    name: string
    tech_stack: string[]
    description: string
    url?: string
  }) => {
    return request('POST', '/profile/project', data)
  },
}

// ─────────────────────────────────────────────────────────────────
// Jobs Endpoints
// ─────────────────────────────────────────────────────────────────

export interface Job {
  id: string
  title: string
  company: string
  location: string
  job_type: string
  salary?: string
  description: string
  requirements: string[]
  responsibilities: string[]
  tags: string[]
  source: string
  source_url: string
  posted_at: string
  deadline: string
  match_score?: number
}

export interface JobsListResponse {
  jobs: Job[]
  total: number
  page: number
  per_page: number
}

export const jobsApi = {
  list: async (params?: {
    page?: number
    per_page?: number
    type?: string
    location?: string
    skills?: string[]
    search?: string
    sort?: 'match' | 'recent' | 'deadline'
  }): Promise<JobsListResponse> => {
    const query = new URLSearchParams()
    if (params) {
      if (params.page) query.append('page', String(params.page))
      if (params.per_page) query.append('per_page', String(params.per_page))
      if (params.type) query.append('type', params.type)
      if (params.location) query.append('location', params.location)
      if (params.skills) query.append('skills', params.skills.join(','))
      if (params.search) query.append('search', params.search)
      if (params.sort) query.append('sort', params.sort)
    }
    return request<JobsListResponse>('GET', `/jobs?${query.toString()}`)
  },

  detail: async (id: string): Promise<Job> => {
    return request<Job>('GET', `/jobs/${id}`)
  },

  matchScore: async (jobId: string): Promise<{ score: number; gaps: string[] }> => {
    return request('GET', `/jobs/${jobId}/match-score`)
  },

  search: async (query: string): Promise<Job[]> => {
    return request<Job[]>('POST', '/jobs/search', { query })
  },
}

// ─────────────────────────────────────────────────────────────────
// Applications Endpoints
// ─────────────────────────────────────────────────────────────────

export interface JobApplication {
  id: string
  job_id: string
  status: 'saved' | 'applied' | 'oa' | 'interview' | 'offer' | 'rejected'
  applied_at?: string
  notes?: string
  job?: Job
}

export const applicationsApi = {
  list: async (): Promise<JobApplication[]> => {
    return request<JobApplication[]>('GET', '/applications')
  },

  create: async (jobId: string): Promise<JobApplication> => {
    return request<JobApplication>('POST', '/applications', { job_id: jobId })
  },

  updateStatus: async (
    applicationId: string,
    status: JobApplication['status']
  ): Promise<JobApplication> => {
    return request<JobApplication>('PUT', `/applications/${applicationId}`, {
      status,
    })
  },

  updateNotes: async (
    applicationId: string,
    notes: string
  ): Promise<JobApplication> => {
    return request<JobApplication>('PUT', `/applications/${applicationId}`, {
      notes,
    })
  },

  delete: async (applicationId: string): Promise<void> => {
    return request('DELETE', `/applications/${applicationId}`)
  },
}

// ─────────────────────────────────────────────────────────────────
// Utility Endpoints
// ─────────────────────────────────────────────────────────────────

export const utilApi = {
  health: async (): Promise<{ status: string; timestamp: string }> => {
    return request('GET', '/health')
  },

  config: async (): Promise<{ apiUrl: string; version: string }> => {
    return request('GET', '/config')
  },
}

// ─────────────────────────────────────────────────────────────────
// Export everything
// ─────────────────────────────────────────────────────────────────

export const api = {
  auth: authApi,
  profile: profileApi,
  jobs: jobsApi,
  applications: applicationsApi,
  util: utilApi,
  token: {
    get: getToken,
    set: setToken,
    clear: clearToken,
  },
}

export default api
