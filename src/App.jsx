/* ─────────────────────────────────────────────────────────────
   App.jsx
   Root component — client-side router.
   Holds `role` state and renders the correct page.
   Also reads the current theme so pages can adapt their colours.

   Role values:
     null         → LandingPage  (role selector)
     'customer'   → CustomerPage (spin & win)
     'admin'      → AdminPage    (dashboard)
───────────────────────────────────────────────────────────── */

import { useState } from 'react'

/* Page-level components */
import LandingPage  from './pages/LandingPage'
import CustomerPage from './pages/customer/CustomerPage'
import AdminPage    from './pages/admin/AdminPage'

export default function App() {
  /* `role` drives which page is rendered */
  const [role, setRole] = useState(null)

  const goHome = () => setRole(null)

  if (role === 'customer') return <CustomerPage onBack={goHome} />
  if (role === 'admin')    return <AdminPage    onBack={goHome} />

  return <LandingPage onSelect={setRole} />
}
