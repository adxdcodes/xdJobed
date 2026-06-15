import { Routes, Route, Navigate, useLocation } from 'react-router-dom'

// Providers & wrappers
import { ToastProvider }  from './hooks/useToast'
import { ThemeProvider }  from './hooks/useTheme'
import ToastContainer     from './components/ui/ToastContainer'
import PageTransition     from './components/layout/PageTransition'

// Public / student pages
import LandingPage    from './pages/LandingPage'
import AuthPage       from './pages/AuthPage'
import ProfilePage    from './pages/ProfilePage'
import JobsPage       from './pages/JobsPage'
import JobDetailPage  from './pages/JobDetailPage'
import DashboardPage  from './pages/DashboardPage'

// Admin pages
import AdminLayout       from './pages/admin/AdminLayout'
import AdminOverview     from './pages/admin/AdminOverview'
import AdminPortals      from './pages/admin/AdminPortals'
import AdminPortalForm   from './pages/admin/AdminPortalForm'
import AdminPortalDetail from './pages/admin/AdminPortalDetail'
import AdminLogs         from './pages/admin/AdminLogs'
import AdminUsers        from './pages/admin/AdminUsers'
import AdminSettings     from './pages/admin/AdminSettings'

// Inner component so useLocation works inside Router
function AnimatedRoutes() {
  const location = useLocation()
  return (
    <PageTransition key={location.pathname}>
      <Routes location={location}>
        {/* ── Public / Student ── */}
        <Route path="/"          element={<LandingPage />} />
        <Route path="/auth"      element={<AuthPage />} />
        <Route path="/profile"   element={<ProfilePage />} />
        <Route path="/jobs"      element={<JobsPage />} />
        <Route path="/jobs/:id"  element={<JobDetailPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />

        {/* ── Admin (nested) ── */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index                   element={<AdminOverview />} />
          <Route path="portals"          element={<AdminPortals />} />
          <Route path="portals/new"      element={<AdminPortalForm />} />
          <Route path="portals/:id"      element={<AdminPortalDetail />} />
          <Route path="portals/:id/edit" element={<AdminPortalForm />} />
          <Route path="logs"             element={<AdminLogs />} />
          <Route path="users"            element={<AdminUsers />} />
          <Route path="settings"         element={<AdminSettings />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </PageTransition>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AnimatedRoutes />
        <ToastContainer />
      </ToastProvider>
    </ThemeProvider>
  )
}
