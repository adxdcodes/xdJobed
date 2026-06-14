/**
 * Skeleton loaders for every data-dependent view.
 * All use the .shimmer CSS class defined in style.css.
 * Automatically invisible when prefers-reduced-motion is set
 * (the shimmer animation stops but the shapes remain as placeholders).
 */

// ── Primitive ────────────────────────────────────────────────
function Bone({ className = '' }: { className?: string }) {
  return <div className={`shimmer skeleton ${className}`} />
}

// ── Job Card Skeleton ────────────────────────────────────────
export function JobCardSkeleton() {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5"
      aria-hidden="true">
      <div className="flex items-start gap-3">
        {/* Logo */}
        <Bone className="w-11 h-11 flex-shrink-0 skeleton-avatar" />

        <div className="flex-1 min-w-0 space-y-3">
          {/* Title row */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 space-y-2">
              <Bone className="skeleton-title w-3/4" />
              <Bone className="skeleton-text w-1/3" />
            </div>
            {/* Match ring placeholder */}
            <Bone className="w-12 h-12 flex-shrink-0 rounded-full" />
          </div>

          {/* Meta row */}
          <div className="flex gap-3">
            <Bone className="skeleton-text w-24" />
            <Bone className="skeleton-text w-20" />
            <Bone className="skeleton-text w-16" />
          </div>

          {/* Tags */}
          <div className="flex gap-2">
            <Bone className="skeleton-badge w-16" />
            <Bone className="skeleton-badge w-14" />
            <Bone className="skeleton-badge w-20" />
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Jobs Grid Skeleton ───────────────────────────────────────
export function JobsGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4" aria-label="Loading jobs…">
      {Array.from({ length: count }).map((_, i) => (
        <JobCardSkeleton key={i} />
      ))}
    </div>
  )
}

// ── Dashboard Stat Card Skeleton ─────────────────────────────
export function StatCardSkeleton() {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-4"
      aria-hidden="true">
      <Bone className="w-10 h-10 skeleton-avatar" />
      <Bone className="skeleton-title w-1/2" />
      <Bone className="skeleton-text w-2/3" />
    </div>
  )
}

// ── Dashboard Application Row Skeleton ──────────────────────
export function AppRowSkeleton() {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl border border-slate-800"
      aria-hidden="true">
      <Bone className="w-9 h-9 flex-shrink-0 skeleton-avatar" />
      <div className="flex-1 space-y-2">
        <Bone className="skeleton-text w-3/4" />
        <Bone className="skeleton-text w-1/2" />
      </div>
      <Bone className="w-24 h-8 skeleton-badge" />
    </div>
  )
}

// ── Dashboard Skeleton (whole layout) ───────────────────────
export function DashboardSkeleton() {
  return (
    <div className="space-y-5" aria-label="Loading dashboard…">
      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pipeline */}
        <div className="lg:col-span-2 bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-3">
          <Bone className="skeleton-title w-40" />
          {/* Pipeline bars */}
          <div className="flex gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Bone key={i} className="flex-1 h-14 rounded-xl" />
            ))}
          </div>
          {/* App rows */}
          {Array.from({ length: 3 }).map((_, i) => <AppRowSkeleton key={i} />)}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-3">
            <Bone className="skeleton-title w-32" />
            {Array.from({ length: 3 }).map((_, i) => (
              <Bone key={i} className="h-12 rounded-xl" />
            ))}
          </div>
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-3">
            <Bone className="skeleton-title w-28" />
            {Array.from({ length: 4 }).map((_, i) => (
              <Bone key={i} className="h-10 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Job Detail Skeleton ──────────────────────────────────────
export function JobDetailSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" aria-label="Loading job…">
      {/* Main */}
      <div className="lg:col-span-2 space-y-5">
        {/* Header */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4"
          aria-hidden="true">
          <div className="flex gap-4">
            <Bone className="w-14 h-14 flex-shrink-0 rounded-2xl" />
            <div className="flex-1 space-y-2">
              <Bone className="skeleton-title w-2/3" />
              <Bone className="skeleton-text w-1/3" />
              <div className="flex gap-2 mt-2">
                <Bone className="skeleton-text w-28" />
                <Bone className="skeleton-text w-20" />
                <Bone className="skeleton-text w-24" />
              </div>
              <div className="flex gap-2">
                <Bone className="skeleton-badge w-20" />
                <Bone className="skeleton-badge w-16" />
                <Bone className="skeleton-badge w-14" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Bone className="h-12 rounded-2xl" aria-hidden="true" />

        {/* Body */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4"
          aria-hidden="true">
          <Bone className="skeleton-title w-32" />
          <Bone className="skeleton-text w-full" />
          <Bone className="skeleton-text w-full" />
          <Bone className="skeleton-text w-4/5" />
          <Bone className="skeleton-title w-28 mt-4" />
          {Array.from({ length: 4 }).map((_, i) => (
            <Bone key={i} className="skeleton-text w-full" />
          ))}
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-5" aria-hidden="true">
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-3">
          <Bone className="skeleton-title w-28" />
          <Bone className="h-2 rounded-full" />
          {Array.from({ length: 4 }).map((_, i) => (
            <Bone key={i} className="skeleton-text w-full" />
          ))}
        </div>
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-3">
          <Bone className="h-11 rounded-xl" />
          <Bone className="h-9 rounded-xl" />
        </div>
      </div>
    </div>
  )
}
