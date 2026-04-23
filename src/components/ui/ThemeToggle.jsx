/* ─────────────────────────────────────────────────────────────
   components/ui/ThemeToggle.jsx
   A pill-shaped toggle button that switches between dark and
   light mode. Reads and updates the global ThemeContext.
   Renders ☀️ when in dark mode (click to go light)
   Renders 🌙 when in light mode (click to go dark)
───────────────────────────────────────────────────────────── */

import { useTheme } from '../../context/ThemeContext'

/**
 * ThemeToggle — place this anywhere in the UI.
 * No props needed — reads context directly.
 */
export default function ThemeToggle() {
  const { toggleTheme, isDark } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold
        transition-all duration-200 select-none"
      style={
        isDark
          ? {
              background: 'rgba(251,191,36,0.12)',
              border: '1px solid rgba(251,191,36,0.3)',
              color: '#fbbf24',
            }
          : {
              background: 'rgba(5,46,22,0.1)',
              border: '1px solid rgba(5,46,22,0.25)',
              color: '#14532d',
            }
      }
    >
      <span className="text-base leading-none">{isDark ? '☀️' : '🌙'}</span>
      <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
    </button>
  )
}
