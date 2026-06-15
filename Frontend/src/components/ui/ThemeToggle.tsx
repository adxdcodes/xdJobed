import { useTheme } from '../../hooks/useTheme'

/**
 * Animated theme toggle — pill-style with sliding indicator.
 * Sun icon for light mode, moon for dark.
 * The indicator slides smoothly between positions.
 */
export default function ThemeToggle() {
  const { isDark, toggle } = useTheme()

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className="relative flex items-center cursor-pointer select-none
        w-16 h-8 rounded-full p-1
        transition-all duration-300 ease-in-out
        focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-indigo-500"
      style={{
        background: isDark
          ? 'linear-gradient(135deg, #1E293B, #0F172A)'
          : 'linear-gradient(135deg, #e0e7ff, #c7d2fe)',
        border: isDark
          ? '1px solid #334155'
          : '1px solid #a5b4fc',
        boxShadow: isDark
          ? 'inset 0 1px 3px rgba(0,0,0,0.4)'
          : 'inset 0 1px 3px rgba(79,70,229,0.15)',
      }}
    >
      {/* Track icons */}
      <span
        aria-hidden="true"
        className="absolute left-2 text-amber-400 transition-all duration-300"
        style={{ opacity: isDark ? 0.3 : 0, fontSize: 13, transform: isDark ? 'scale(0.8)' : 'scale(1)' }}
      >
        ☀
      </span>
      <span
        aria-hidden="true"
        className="absolute right-2 text-indigo-300 transition-all duration-300"
        style={{ opacity: isDark ? 1 : 0.3, fontSize: 12, transform: isDark ? 'scale(1)' : 'scale(0.8)' }}
      >
        ☽
      </span>

      {/* Sliding pill indicator */}
      <span
        className="relative z-10 flex items-center justify-center
          w-6 h-6 rounded-full
          shadow-md transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        style={{
          transform: isDark ? 'translateX(32px)' : 'translateX(0)',
          background: isDark
            ? 'linear-gradient(135deg, #6366F1, #4F46E5)'
            : 'linear-gradient(135deg, #FBBF24, #F59E0B)',
          boxShadow: isDark
            ? '0 2px 8px rgba(99,102,241,0.5)'
            : '0 2px 8px rgba(245,158,11,0.4)',
        }}
      >
        {/* Icon inside pill */}
        <span
          aria-hidden="true"
          className="text-white leading-none transition-all duration-200"
          style={{ fontSize: 12, display: 'block' }}
        >
          {isDark ? '☽' : '☀'}
        </span>
      </span>
    </button>
  )
}
