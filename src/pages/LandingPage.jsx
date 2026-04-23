/* ─────────────────────────────────────────────────────────────
   pages/LandingPage.jsx
   The first screen users see. Displays the spinning wheel logo
   and two role-selection cards (Customer / Admin).
   Clicking a card calls onSelect(role) which is handled by App.

   Props:
     onSelect  (role: 'customer' | 'admin') => void
───────────────────────────────────────────────────────────── */

import wheelSvg    from '../assets/wheel.svg'
import customerSvg from '../assets/customer.svg'
import adminSvg    from '../assets/admin.svg'

import { GreenBlobs }   from '../components/ui/Blobs'
import RoleCard         from '../components/ui/RoleCard'
import SpinKeyframes    from '../components/ui/SpinKeyframes'
import { BG_GREEN, glassGreen, glassStone } from '../constants/theme'

/* ── Inline style objects for each role card ── */

/** Icon wrapper style for the Customer card */
const customerIconBg = {
  background: 'rgba(22,163,74,0.25)',
  border: '2px solid rgba(251,191,36,0.5)',
  boxShadow: '0 0 20px rgba(22,163,74,0.3)',
}

/** CTA button style for the Customer card */
const customerCtaStyle = {
  background: 'linear-gradient(135deg,#16a34a,#15803d)',
  color: '#fbbf24',
  boxShadow: '0 4px 20px rgba(22,163,74,0.5)',
  border: '1px solid rgba(251,191,36,0.4)',
}

/** Icon wrapper style for the Admin card */
const adminIconBg = {
  background: 'rgba(68,64,60,0.6)',
  border: '2px solid rgba(251,191,36,0.5)',
  boxShadow: '0 0 20px rgba(251,191,36,0.2)',
}

/** CTA button style for the Admin card */
const adminCtaStyle = {
  background: 'linear-gradient(135deg,#44403c,#292524)',
  color: '#fbbf24',
  boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
  border: '1px solid rgba(251,191,36,0.4)',
}

/* ─────────────────────────────────────────────────────────────
   Component
───────────────────────────────────────────────────────────── */
export default function LandingPage({ onSelect }) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{ background: BG_GREEN }}
    >
      {/* Ambient background blobs */}
      <GreenBlobs />

      {/* ── Hero header ── */}
      <div className="relative flex flex-col items-center mb-12">
        {/* Spinning wheel logo */}
        <div className="relative mb-6">
          <img
            src={wheelSvg}
            alt="Spin the Wheel"
            className="w-32 h-32"
            style={{
              filter: 'drop-shadow(0 0 32px rgba(251,191,36,0.7))',
              animation: 'spin 12s linear infinite',
            }}
          />
        </div>

        {/* App title */}
        <h1
          className="text-5xl font-black tracking-tight text-center"
          style={{ color: '#fbbf24', textShadow: '0 0 40px rgba(251,191,36,0.4)' }}
        >
          Spin the Wheel
        </h1>

        {/* Subtitle */}
        <p className="text-white/40 text-sm mt-3 tracking-widest uppercase">
          Choose your role to continue
        </p>

        {/* Decorative gold divider */}
        <div
          className="mt-4 w-24 h-0.5 rounded-full"
          style={{ background: 'linear-gradient(90deg,transparent,#fbbf24,transparent)' }}
        />
      </div>

      {/* ── Role selection cards ── */}
      <div className="relative flex flex-col sm:flex-row gap-6 w-full max-w-lg">

        {/* Customer card */}
        <RoleCard
          icon={customerSvg}
          iconAlt="Customer"
          iconBg={customerIconBg}
          cardStyle={glassGreen}
          title="Customer"
          subtitle="Spin & win amazing prizes"
          ctaLabel="🎡 Play Now"
          ctaStyle={customerCtaStyle}
          onClick={() => onSelect('customer')}
        />

        {/* Vertical "OR" divider — visible on sm+ screens */}
        <div className="hidden sm:flex flex-col items-center justify-center gap-2">
          <div className="w-px flex-1" style={{ background: 'rgba(251,191,36,0.2)' }} />
          <span className="text-xs font-bold px-2" style={{ color: 'rgba(251,191,36,0.5)' }}>
            OR
          </span>
          <div className="w-px flex-1" style={{ background: 'rgba(251,191,36,0.2)' }} />
        </div>

        {/* Admin card */}
        <RoleCard
          icon={adminSvg}
          iconAlt="Admin"
          iconBg={adminIconBg}
          cardStyle={glassStone}
          title="Admin"
          subtitle="Manage wheel & prizes"
          ctaLabel="⚙️ Dashboard"
          ctaStyle={adminCtaStyle}
          onClick={() => onSelect('admin')}
        />
      </div>

      {/* Footer version tag */}
      <p className="relative text-white/20 text-xs mt-12 tracking-widest uppercase">
        🎡 Spin the Wheel &nbsp;·&nbsp; v1.0
      </p>

      {/* Inject spin keyframe animation */}
      <SpinKeyframes />
    </div>
  )
}
