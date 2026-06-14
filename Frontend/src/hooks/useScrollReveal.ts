import { useEffect, useRef } from 'react'

interface ScrollRevealOptions {
  threshold?: number   // 0–1, how much of element must be visible
  rootMargin?: string  // e.g. '0px 0px -80px 0px' to trigger slightly early
  once?: boolean       // only animate once (default true)
}

/**
 * Attaches Intersection Observer to a container ref.
 * All children with class `reveal`, `reveal-left`, or `reveal-scale`
 * get the `visible` class added when they enter the viewport.
 *
 * Usage:
 *   const containerRef = useScrollReveal()
 *   <section ref={containerRef}>
 *     <div className="reveal">...</div>
 *     <div className="reveal" style={{ transitionDelay: '100ms' }}>...</div>
 *   </section>
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: ScrollRevealOptions = {}
) {
  const { threshold = 0.12, rootMargin = '0px 0px -60px 0px', once = true } = options
  const ref = useRef<T>(null)

  useEffect(() => {
    const container = ref.current
    if (!container) return

    // Respect user's motion preference — if reduced motion, make everything visible immediately
    const motionOk = !window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const targets = container.querySelectorAll<HTMLElement>('.reveal, .reveal-left, .reveal-scale')

    if (!motionOk) {
      targets.forEach((el) => el.classList.add('visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            if (once) observer.unobserve(entry.target)
          } else if (!once) {
            entry.target.classList.remove('visible')
          }
        })
      },
      { threshold, rootMargin }
    )

    targets.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return ref
}

/**
 * Simple single-element version for one-off reveals.
 * Returns a ref to attach to the element itself.
 */
export function useRevealRef<T extends HTMLElement = HTMLDivElement>(
  options: ScrollRevealOptions = {}
) {
  const { threshold = 0.1, rootMargin = '0px 0px -40px 0px', once = true } = options
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const motionOk = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!motionOk) { el.classList.add('visible'); return }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          if (once) observer.disconnect()
        }
      },
      { threshold, rootMargin }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return ref
}
