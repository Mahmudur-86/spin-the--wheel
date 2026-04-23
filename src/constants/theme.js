
/* ── Dark mode tokens ── */
const dark = {
  bgGreen: 'linear-gradient(145deg, #052e16 0%, #14532d 40%, #1a2e05 100%)',
  bgStone: 'linear-gradient(145deg, #1c1917 0%, #292524 50%, #1c1917 100%)',
  glassGreen: {
    background:     'rgba(22,163,74,0.12)',
    border:         '1px solid rgba(251,191,36,0.35)',
    backdropFilter: 'blur(16px)',
  },
  glassStone: {
    background:     'rgba(28,25,23,0.55)',
    border:         '1px solid rgba(251,191,36,0.35)',
    backdropFilter: 'blur(16px)',
  },
  textPrimary:   '#fbbf24',
  textMuted:     'rgba(255,255,255,0.4)',
  backBtnBg:     'rgba(251,191,36,0.15)',
  backBtnBorder: 'rgba(251,191,36,0.4)',
  backBtnColor:  '#fbbf24',
  cardBg:        'rgba(255,255,255,0.07)',
  cardBorder:    'rgba(255,255,255,0.12)',
  inputBg:       'rgba(255,255,255,0.08)',
  inputBorder:   'rgba(255,255,255,0.12)',
}

/* ── Light mode tokens ── */
const light = {
  bgGreen: 'linear-gradient(145deg, #f0fdf4 0%, #dcfce7 40%, #f0fdf4 100%)',
  bgStone: 'linear-gradient(145deg, #fafaf9 0%, #f5f5f4 50%, #fafaf9 100%)',
  glassGreen: {
    background:     'rgba(22,163,74,0.08)',
    border:         '1px solid rgba(22,163,74,0.3)',
    backdropFilter: 'blur(16px)',
  },
  glassStone: {
    background:     'rgba(255,255,255,0.85)',
    border:         '1px solid rgba(0,0,0,0.12)',
    backdropFilter: 'blur(16px)',
  },
  textPrimary:   '#14532d',
  textMuted:     'rgba(15,23,42,0.5)',
  backBtnBg:     'rgba(22,163,74,0.1)',
  backBtnBorder: 'rgba(22,163,74,0.3)',
  backBtnColor:  '#15803d',
  cardBg:        'rgba(255,255,255,0.85)',
  cardBorder:    'rgba(0,0,0,0.1)',
  inputBg:       'rgba(0,0,0,0.04)',
  inputBorder:   'rgba(0,0,0,0.12)',
}

/**
 * getTheme(isDark) — returns the full token object for the current mode.
 */
export function getTheme(isDark) {
  return isDark ? dark : light
}

/** Brand gold colour */
export const GOLD = '#fbbf24'

/* ── Legacy named exports — kept so existing components don't break ── */

/** @deprecated use getTheme(isDark).bgGreen instead */
export const BG_GREEN = dark.bgGreen

/** @deprecated use getTheme(isDark).bgStone instead */
export const BG_STONE = dark.bgStone

/** @deprecated use getTheme(isDark).glassGreen instead */
export const glassGreen = dark.glassGreen

/** @deprecated use getTheme(isDark).glassStone instead */
export const glassStone = dark.glassStone
