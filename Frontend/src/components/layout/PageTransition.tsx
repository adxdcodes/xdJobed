import { useEffect, useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Wraps page content with a smooth fade-up transition on every route change.
 * Uses the `page-enter` CSS animation defined in style.css.
 * Respects prefers-reduced-motion (animation is 0.01ms when set).
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Remove then re-add the class to re-trigger the animation on route change
    el.classList.remove('page-enter')
    // Force a reflow so the browser registers the class removal
    void el.offsetHeight
    el.classList.add('page-enter')
  }, [pathname])

  return (
    <div ref={ref} className="page-enter">
      {children}
    </div>
  )
}
