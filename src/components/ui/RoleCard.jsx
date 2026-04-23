/* ─────────────────────────────────────────────────────────────
   components/ui/RoleCard.jsx
   Generic role-selection card used on the Landing page.
   Accepts all display data as props so it can render both the
   Customer card and the Admin card without duplication.

   Props:
     icon       string   — path/URL to the role icon image
     iconAlt    string   — alt text for the icon
     iconBg     object   — inline style for the icon wrapper background
     cardStyle  object   — inline style for the outer card (glass effect)
     title      string   — role name displayed in bold
     subtitle   string   — short description line
     ctaLabel   string   — text inside the call-to-action button
     ctaStyle   object   — inline style for the CTA button
     onClick    () => void — fired when the card is clicked
───────────────────────────────────────────────────────────── */

/**
 * RoleCard — a hoverable glass card that represents a user role.
 * Lifts on hover and scales the icon for a polished feel.
 */
export default function RoleCard({
  icon,
  iconAlt,
  iconBg,
  cardStyle,
  title,
  subtitle,
  ctaLabel,
  ctaStyle,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className="flex-1 group flex flex-col items-center gap-5 p-8 rounded-3xl
        transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
      style={cardStyle}
    >
      {/* ── Role icon with glowing border ── */}
      <div
        className="w-24 h-24 rounded-2xl flex items-center justify-center p-2
          transition-transform duration-300 group-hover:scale-110"
        style={iconBg}
      >
        <img src={icon} alt={iconAlt} className="w-full h-full" />
      </div>

      {/* ── Role title and subtitle ── */}
      <div className="text-center">
        <p className="font-black text-xl" style={{ color: '#fbbf24' }}>
          {title}
        </p>
        <p className="text-white/50 text-xs mt-1.5">{subtitle}</p>
      </div>

      {/* ── Call-to-action pill ── */}
      <span
        className="w-full py-2.5 rounded-xl text-sm font-bold text-center
          transition-all duration-200 group-hover:opacity-90"
        style={ctaStyle}
      >
        {ctaLabel}
      </span>
    </button>
  )
}
