# HirePath Architecture

## Tech Stack Clarification

### Frontend (React Vite)
- React 19 + TypeScript
- Tailwind CSS v4
- Lucide React icons
- React Router v7
- **Calls**: Spring Boot REST APIs only

### Backend (Spring Boot)
- Spring Boot 3.x
- Spring Security (JWT auth)
- Spring Data JPA (ORM)
- Spring Web (REST APIs)
- **Handles**: Auth, validation, business logic, job aggregation

### Database (Supabase PostgreSQL)
- **ONLY** for data storage
- No Supabase Auth
- No Supabase RLS policies
- No Supabase RealTime
- Direct PostgreSQL connection from Spring Boot

---

## API Flow

```
Frontend (React)
    ↓
Spring Boot REST APIs (http://localhost:8080/api/*)
    ↓
PostgreSQL Database (via Supabase)
```

## Spring Boot Endpoints to Build

### Auth
- `POST /api/auth/register` - Create user account
- `POST /api/auth/login` - Login, return JWT
- `POST /api/auth/refresh` - Refresh JWT token
- `POST /api/auth/logout` - Invalidate token

### Profile
- `GET /api/profile` - Get logged-in user's profile
- `PUT /api/profile` - Update profile
- `PUT /api/profile/skills` - Update skills
- `PUT /api/profile/experience` - Add internship/project

### Jobs
- `GET /api/jobs` - List all jobs (with filters, search, pagination)
- `GET /api/jobs/:id` - Get job detail
- `GET /api/jobs/match-score` - Calculate AI match score
- `POST /api/jobs/search` - Full-text search across aggregated jobs

### Applications
- `GET /api/applications` - Get user's job applications
- `POST /api/applications` - Save/apply to a job
- `PUT /api/applications/:id` - Update application status
- `DELETE /api/applications/:id` - Remove application

### Utilities
- `GET /api/health` - Server health check
- `GET /api/config` - Frontend config (API URL, etc.)

---

## Frontend API Integration

Replace `lib/mockData.ts` with `lib/api.ts`:

```typescript
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

export const api = {
  // Auth
  auth: {
    register: (data) => POST(`${API_BASE}/auth/register`, data),
    login: (email, password) => POST(`${API_BASE}/auth/login`, { email, password }),
    logout: () => POST(`${API_BASE}/auth/logout`, {}),
  },
  
  // Jobs
  jobs: {
    list: (filters) => GET(`${API_BASE}/jobs`, { params: filters }),
    detail: (id) => GET(`${API_BASE}/jobs/${id}`),
    matchScore: (profileId, jobId) => GET(`${API_BASE}/jobs/match-score`, { params: { profileId, jobId } }),
  },
  
  // Applications
  applications: {
    list: () => GET(`${API_BASE}/applications`),
    create: (jobId) => POST(`${API_BASE}/applications`, { jobId }),
    updateStatus: (id, status) => PUT(`${API_BASE}/applications/${id}`, { status }),
  },
  
  // Profile
  profile: {
    get: () => GET(`${API_BASE}/profile`),
    update: (data) => PUT(`${API_BASE}/profile`, data),
  },
}
```

---

## Database Schema (PostgreSQL)

No RLS policies needed — Spring Boot handles all authorization.

```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  full_name VARCHAR(255),
  avatar_url TEXT,
  degree VARCHAR(100),
  branch VARCHAR(100),
  college VARCHAR(255),
  graduation_year INT,
  cgpa VARCHAR(10),
  skills TEXT[] DEFAULT '{}',
  bio TEXT,
  location VARCHAR(255),
  linkedin_url TEXT,
  github_url TEXT,
  portfolio_url TEXT,
  resume_url TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Jobs table (aggregated from portals)
CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  location VARCHAR(255),
  job_type VARCHAR(50),
  salary VARCHAR(100),
  description TEXT,
  requirements TEXT[],
  responsibilities TEXT[],
  tags TEXT[],
  source VARCHAR(100),
  source_url TEXT,
  posted_at TIMESTAMPTZ,
  deadline TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Job Applications table
CREATE TABLE job_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  status VARCHAR(50) CHECK (status IN ('saved','applied','oa','interview','offer','rejected')),
  applied_at TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, job_id)
);

-- Internships table
CREATE TABLE internships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  company VARCHAR(255),
  role VARCHAR(255),
  duration VARCHAR(100),
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Projects table
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255),
  tech_stack TEXT[],
  description TEXT,
  url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX idx_job_applications_user_id ON job_applications(user_id);
CREATE INDEX idx_job_applications_job_id ON job_applications(job_id);
CREATE INDEX idx_internships_user_id ON internships(user_id);
CREATE INDEX idx_projects_user_id ON projects(user_id);
CREATE INDEX idx_jobs_title ON jobs USING gin(to_tsvector('english', title));
CREATE INDEX idx_jobs_company ON jobs(company);
```

---

## Environment Variables

### Frontend (.env)
```
VITE_API_URL=http://localhost:8080
```

### Backend (application.yml)
```yaml
spring:
  datasource:
    url: jdbc:postgresql://[supabase-host]/postgres
    username: postgres
    password: [your-supabase-password]
  jpa:
    hibernate:
      ddl-auto: validate
  jwt:
    secret: [long-random-secret-key]
    expiration: 86400000  # 24 hours

server:
  port: 8080
```

---

## Authentication Flow

1. **User signs up**: `POST /api/auth/register` → Spring Boot creates user + hashes password → saves to PostgreSQL
2. **User logs in**: `POST /api/auth/login` → Spring Boot validates → returns JWT token
3. **Subsequent requests**: Frontend sends JWT in `Authorization: Bearer <token>` header
4. **Spring Security**: Validates token → extracts user_id → handles authorization

---

## Job Aggregation Strategy

Spring Boot will periodically (via Spring Scheduler):
1. Scrape/API call to: LinkedIn, Indeed, Naukri, Internshala, company career pages
2. Parse and normalize job data
3. Store in PostgreSQL `jobs` table
4. Deduplicate, update expiry flags

---

## No Supabase Backend Services Used
❌ Supabase Auth
❌ Supabase RLS Policies
❌ Supabase RealTime
❌ Supabase Functions
✅ Supabase PostgreSQL (database only)

Everything else → **Spring Boot**.
