/* ─────────────────────────────────────────────────────────────
   components/ui/Blobs.jsx
   Ambient decorative background blobs rendered as fixed,
   pointer-events-none elements so they never block interaction.

   Props:
     variant  "green" (default) | "stone"
              Controls which colour palette the blobs use.
───────────────────────────────────────────────────────────── */

/**
 * GreenBlobs — soft radial gradients for the green-themed pages
 * (Landing page and Customer page).
 */
export function GreenBlobs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Top-left green glow */}
      <div
        className="absolute -top-40 -left-40 w-96 h-96 rounded-full opacity-30"
        style={{ background: 'radial-gradient(circle,#16a34a,transparent 70%)' }}
      />
      {/* Bottom-right gold glow */}
      <div
        className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full opacity-25"
        style={{ background: 'radial-gradient(circle,#fbbf24,transparent 70%)' }}
      />
      {/* Centre subtle gold glow */}
      <div
        className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full opacity-10 -translate-x-1/2 -translate-y-1/2"
        style={{ background: 'radial-gradient(circle,#fbbf24,transparent 70%)' }}
      />
    </div>
  )
}

/**
 * StoneBlobs — muted gold glows for the dark Admin page.
 */
export function StoneBlobs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Top-left gold glow */}
      <div
        className="absolute -top-40 -left-40 w-96 h-96 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle,#fbbf24,transparent 70%)' }}
      />
      {/* Bottom-right gold glow */}
      <div
        className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full opacity-15"
        style={{ background: 'radial-gradient(circle,#fbbf24,transparent 70%)' }}
      />
    </div>
  )
}
