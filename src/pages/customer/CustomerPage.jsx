/* ─────────────────────────────────────────────────────────────
   pages/customer/CustomerPage.jsx
   The Customer-facing view. Currently a placeholder that shows
   the spinning wheel and a "coming soon" message.
   Full spin-and-win gameplay will be built inside this folder.

   Props:
     onBack  () => void — navigates back to the Landing page
───────────────────────────────────────────────────────────── */

import wheelSvg  from '../../assets/wheel.svg'
import { GreenBlobs } from '../../components/ui/Blobs'
import BackButton     from '../../components/ui/BackButton'
import SpinKeyframes  from '../../components/ui/SpinKeyframes'
import { BG_GREEN }   from '../../constants/theme'

export default function CustomerPage({ onBack }) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-6 px-4"
      style={{ background: BG_GREEN }}
    >
      {/* Ambient background blobs */}
      <GreenBlobs />

      {/* Spinning wheel preview */}
      <img
        src={wheelSvg}
        alt="wheel"
        className="w-36 h-36 drop-shadow-2xl"
        style={{
          animation: 'spin 6s linear infinite',
          filter: 'drop-shadow(0 0 28px rgba(251,191,36,0.6))',
        }}
      />

      {/* Page title */}
      <h1 className="text-3xl font-black tracking-tight" style={{ color: '#fbbf24' }}>
        🎡 Spin the Wheel
      </h1>

      {/* Placeholder message — replace with actual game UI */}
      <p className="text-white/50 text-sm">Customer view — coming soon</p>

      {/* Back navigation */}
      <BackButton onClick={onBack} />

      {/* Inject spin keyframe animation */}
      <SpinKeyframes />
    </div>
  )
}
