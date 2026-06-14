# HirePath — Find. Apply. Prepare. Land.

> A full-stack job search + preparation platform for students.
>
> **Frontend**: React + Vite + TypeScript  
> **Backend**: Spring Boot (Java)  
> **Database**: Supabase PostgreSQL *(database only — NO Supabase Auth/RLS/Functions)*  

---

## Architecture at a Glance

```
┌────────────────────────────┐
│  React Frontend (Vite)     │
│  - Landing, Auth, Jobs,    │
│  - Profile, Dashboard      │
└──────────────┬─────────────┘
               │ REST API calls
               ↓
┌────────────────────────────┐
│  Spring Boot Backend       │
│  - JWT Auth                │
│  - Job aggregation         │
│  - Profile mgmt            │
│  - Application tracking    │
└──────────────┬─────────────┘
               │ JDBC/JPA
               ↓
┌────────────────────────────┐
│  PostgreSQL on Supabase    │
│  (Pure database, no RLS)   │
└────────────────────────────┘
```

**Key Point**: Supabase is used **only as a PostgreSQL database**. Spring Boot handles:
- User authentication (JWT)
- Authorization (Spring Security)
- All business logic
- Job aggregation from portals
- Resume/cover letter generation

---

## What's In the Frontend (React)

6 pages, 100% responsive UI built with Tailwind CSS v4:

| Page | File | Features |
|------|------|----------|
| Landing | `LandingPage.tsx` | Hero, features, stats, testimonials, CTA |
| Auth | `AuthPage.tsx` | Sign up / Login (calls `/api/auth/register`, `/api/auth/login`) |
| Profile | `ProfilePage.tsx` | 5-step wizard (calls `/api/profile/*`) |
| Jobs | `JobsPage.tsx` | Search, filter, sort (calls `/api/jobs`) |
| Job Detail | `JobDetailPage.tsx` | Full detail + prep guide (calls `/api/jobs/:id`) |
| Dashboard | `DashboardPage.tsx` | Application tracker (calls `/api/applications`) |

**All API calls go to Spring Boot** — no direct database access, no Supabase Auth.

---

## Frontend Setup

```bash
cd hirepath

# Install deps
npm install

# Create .env
cat > .env << 'DOTENV'
VITE_API_URL=http://localhost:8080
DOTENV

# Run dev server (Vite)
npm run dev
```

Frontend runs on `http://localhost:5173`

---

## Backend Setup (Spring Boot)

Create a new Spring Boot project:

```bash
# Using Spring Boot CLI or Spring Initializer (start.spring.io)
# Dependencies:
# - Spring Web
# - Spring Data JPA
# - PostgreSQL Driver
# - Spring Security
# - JWT (jjwt library)

# Or use Maven:
mvn spring-boot:new -DgroupId=com.hirepath -DartifactId=backend -Dversion=1.0.0
```

**Core structure needed**:

```
src/main/java/com/hirepath/
├── HirePathApplication.java         # Main app
├── config/
│   ├── SecurityConfig.java          # Spring Security + JWT
│   └── CorsConfig.java              # Enable CORS for React
├── controller/
│   ├── AuthController.java          # /api/auth/*
│   ├── ProfileController.java       # /api/profile/*
│   ├── JobsController.java          # /api/jobs/*
│   ├── ApplicationsController.java  # /api/applications/*
│   └── UtilController.java          # /api/health, /api/config
├── service/
│   ├── AuthService.java
│   ├── ProfileService.java
│   ├── JobService.java
│   ├── ApplicationService.java
│   └── JobAggregationService.java   # Scrape portals
├── repository/
│   ├── UserRepository.java
│   ├── ProfileRepository.java
│   ├── JobRepository.java
│   ├── ApplicationRepository.java
│   ├── InternshipRepository.java
│   └── ProjectRepository.java
├── entity/
│   ├── User.java
│   ├── Profile.java
│   ├── Job.java
│   ├── JobApplication.java
│   ├── Internship.java
│   └── Project.java
├── dto/
│   ├── AuthRequest.java
│   ├── AuthResponse.java
│   ├── ProfileDTO.java
│   ├── JobDTO.java
│   └── ApplicationDTO.java
└── util/
    ├── JwtUtil.java                 # JWT generation/validation
    └── PasswordEncoder.java         # Bcrypt passwords
```

### application.yml

```yaml
spring:
  datasource:
    url: jdbc:postgresql://db.supabase.co:5432/postgres
    username: postgres
    password: ${DB_PASSWORD}
    driver-class-name: org.postgresql.Driver
  
  jpa:
    hibernate:
      ddl-auto: validate
    show-sql: false
    properties:
      hibernate:
        dialect: org.hibernate.dialect.PostgreSQLDialect

  application:
    name: hirepath-backend

server:
  port: 8080
  servlet:
    context-path: /

app:
  jwt:
    secret: ${JWT_SECRET:your-super-secret-key-change-in-prod}
    expiration: 86400000  # 24 hours
```

---

## Database Setup

Create PostgreSQL tables in Supabase. Use this SQL:

```sql
-- Run in Supabase SQL Editor

-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Profiles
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

-- Jobs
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

-- Job Applications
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

-- Internships
CREATE TABLE internships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  company VARCHAR(255),
  role VARCHAR(255),
  duration VARCHAR(100),
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Projects
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255),
  tech_stack TEXT[],
  description TEXT,
  url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_job_applications_user_id ON job_applications(user_id);
CREATE INDEX idx_job_applications_job_id ON job_applications(job_id);
CREATE INDEX idx_internships_user_id ON internships(user_id);
CREATE INDEX idx_projects_user_id ON projects(user_id);
CREATE INDEX idx_jobs_title ON jobs USING gin(to_tsvector('english', title));
CREATE INDEX idx_jobs_company ON jobs(company);
```

---

## API Endpoints to Implement

See `ARCHITECTURE.md` for full endpoint list.

### Quick Reference

**Auth**
- `POST /api/auth/register` → returns JWT
- `POST /api/auth/login` → returns JWT
- `POST /api/auth/logout`
- `GET /api/auth/me` → current user (protected)

**Profile**
- `GET /api/profile` → get user's profile (protected)
- `PUT /api/profile` → update profile (protected)

**Jobs**
- `GET /api/jobs?page=1&search=...&type=...&location=...&sort=match`
- `GET /api/jobs/:id`
- `GET /api/jobs/:id/match-score` (protected) → calculate AI fit

**Applications**
- `GET /api/applications` (protected) → user's applications
- `POST /api/applications` (protected) → save/apply
- `PUT /api/applications/:id` (protected) → update status

---

## Frontend API Client

Located in `src/lib/api.ts` — fully typed, ready to use:

```typescript
import { api } from './lib/api'

// Sign up
const user = await api.auth.register({
  email: 'student@example.com',
  password: 'securepass',
  full_name: 'Priya Sharma',
})

// Get jobs
const { jobs } = await api.jobs.list({
  search: 'React',
  type: 'Internship',
  sort: 'match',
})

// Apply to job
await api.applications.create(jobId)

// Update profile
await api.profile.update({ skills: ['React', 'Python'] })
```

---

## Running Everything Together

**Terminal 1 — Frontend**:
```bash
cd hirepath
npm run dev
# http://localhost:5173
```

**Terminal 2 — Backend**:
```bash
cd hirepath-backend
mvn spring-boot:run
# http://localhost:8080
```

**Browser**: Open http://localhost:5173 and test the flow.

---

## What's NOT in This Frontend

❌ Supabase Auth  
❌ Supabase RLS Policies  
❌ Supabase RealTime  
❌ Direct database queries  

All of those are **Spring Boot's job**.

---

## Next Steps

1. **Backend Setup** ← you're here now
   - Scaffold Spring Boot project
   - Implement controllers + services
   - Wire JWT auth
   
2. **Job Aggregation**
   - Build scrapers for LinkedIn, Indeed, Naukri, etc.
   - Store normalized data in jobs table
   
3. **AI Features**
   - Match score algorithm (compare JD vs profile)
   - Resume tailoring (pass JD + profile → generate resume)
   - Cover letter generation
   - Mock interview sessions
   
4. **Polish**
   - Error handling
   - Logging
   - Rate limiting
   - Caching

---

## Files Included

```
hirepath/
├── src/pages/          # 6 React pages
├── src/components/     # Reusable UI components
├── src/lib/api.ts      # API client (Spring Boot only)
├── src/lib/mockData.ts # Sample job data (for dev)
├── ARCHITECTURE.md     # Full tech spec
├── README.md           # This file
└── .env.example        # Environment vars
```

---

**Start building the backend! Questions? Check ARCHITECTURE.md for the full spec.**
