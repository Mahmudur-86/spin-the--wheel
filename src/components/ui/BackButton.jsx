/* ─────────────────────────────────────────────────────────────
   components/ui/BackButton.jsx
   Reusable "← Back to Home" button used on both the Customer
   and Admin pages to navigate back to the Landing page.

   Props:
     onClick  () => void   — callback fired when the button is clicked
     label    string       — optional custom label (default: "← Back to Home")
───────────────────────────────────────────────────────────── */

/**
 * BackButton renders a gold-tinted ghost button.
 * Keeps navigation styling consistent across all pages.
 */
export default function BackButton({ onClick, label = '← Back to Home' }) {
  return (
    <button
      onClick={onClick}
      className="mt-2 px-6 py-2.5 rounded-xl text-sm font-semibold
        transition-all duration-200 hover:opacity-80"
      style={{
        background: 'rgba(251,191,36,0.15)',
        color: '#fbbf24',
        border: '1px solid rgba(251,191,36,0.4)',
      }}
    >
      {label}
    </button>
  )
}
