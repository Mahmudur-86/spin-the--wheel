/* ─────────────────────────────────────────────────────────────
   components/ui/SpinKeyframes.jsx
   Injects the global CSS @keyframes rule for the wheel spin
   animation. Rendered once inside LandingPage so the animation
   is available to any element that uses `animation: spin ...`.
───────────────────────────────────────────────────────────── */

/**
 * SpinKeyframes — injects a <style> tag with the spin keyframe.
 * Place this once near the root of any page that needs the
 * spinning wheel animation.
 */
export default function SpinKeyframes() {
  return (
    <style>{`
      @keyframes spin {
        from { transform: rotate(0deg); }
        to   { transform: rotate(360deg); }
      }
    `}</style>
  )
}
