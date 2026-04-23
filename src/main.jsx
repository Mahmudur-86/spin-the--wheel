/* ─────────────────────────────────────────────────────────────
   main.jsx
   React entry point. Mounts the app into #root and wraps it
   with ThemeProvider so every component can access the current
   dark/light mode via useTheme().
───────────────────────────────────────────────────────────── */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from './context/ThemeContext'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* ThemeProvider makes useTheme() available to the entire tree */}
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
