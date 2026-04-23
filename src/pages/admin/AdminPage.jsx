/* ─────────────────────────────────────────────────────────────
   pages/admin/AdminPage.jsx
   The Admin dashboard view. Currently a placeholder that shows
   the admin icon and a "coming soon" message.
   Wheel configuration, prize management, and analytics will
   be built inside this folder.

   Props:
     onBack  () => void — navigates back to the Landing page
───────────────────────────────────────────────────────────── */

import adminSvg       from '../../assets/admin.svg'
import { StoneBlobs } from '../../components/ui/Blobs'
import BackButton     from '../../components/ui/BackButton'
import { BG_STONE }   from '../../constants/theme'

export default function AdminPage({ onBack }) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-6 px-4"
      style={{ background: BG_STONE }}
    >
      {/* Ambient background blobs (stone/gold palette) */}
      <StoneBlobs />

      {/* Admin icon */}
      <img
        src={adminSvg}
        alt="admin"
        className="w-32 h-32 drop-shadow-2xl"
        style={{ filter: 'drop-shadow(0 0 24px rgba(251,191,36,0.5))' }}
      />

      {/* Page title */}
      <h1 className="text-3xl font-black tracking-tight" style={{ color: '#fbbf24' }}>
        ⚙️ Admin Panel
      </h1>

      {/* Placeholder message — replace with actual dashboard UI */}
      <p className="text-white/50 text-sm">Admin view — coming soon</p>

      {/* Back navigation */}
      <BackButton onClick={onBack} />
    </div>
  )
}
