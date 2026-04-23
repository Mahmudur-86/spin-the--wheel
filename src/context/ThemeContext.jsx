/* ─────────────────────────────────────────────────────────────
   context/ThemeContext.jsx
   Global theme context — provides `theme` ('dark' | 'light')
   and `toggleTheme` to every component in the tree.
   Persists the user's preference to localStorage so it
   survives page refreshes.
───────────────────────────────────────────────────────────── */

import { createContext, useContext, useState, useEffect } from 'react'

/* Create the context with a safe default */
const ThemeContext = createContext({ theme: 'dark', toggleTheme: () => {} })

/**
 * ThemeProvider — wrap the app root with this to make
 * `useTheme()` available everywhere.
 */
export function ThemeProvider({ children }) {
  /* Read saved preference, fall back to 'dark' */
  const [theme, setTheme] = useState(
    () => localStorage.getItem('stw-theme') || 'dark'
  )

  /* Persist whenever theme changes */
  useEffect(() => {
    localStorage.setItem('stw-theme', theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme(t => (t === 'dark' ? 'light' : 'dark'))
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

/**
 * useTheme — convenience hook.
 * Returns { theme, toggleTheme, isDark, isLight }
 */
export function useTheme() {
  const ctx = useContext(ThemeContext)
  return {
    ...ctx,
    isDark:  ctx.theme === 'dark',
    isLight: ctx.theme === 'light',
  }
}
