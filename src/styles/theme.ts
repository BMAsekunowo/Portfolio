/* =========================================
   THEME CONFIGURATION
   Centralized design tokens for color,
   typography, radius, and layout consistency.
========================================= */

export const theme = {
  /* ---------- Color Palette ---------- */
  colors: {
    bg: '#060d1a',            // Page background
    surface: '#0b1224',       // Card / panel surface
    primary: '#0077ff',       // Primary blue
    accent: '#00c2b8',        // Teal accent
    highlight: '#e2b714',     // Emphasis yellow
    alert: '#ff003c',         // Error / alert red
    glow: '#ff0050',          // Neon accent
    textMain: '#e6edf3',      // Main text
    textMuted: '#9da3af',     // Secondary text
    border: '#1b2235',        // Border / divider
  },

  /* ---------- Gradients ---------- */
  gradients: {
    hero: 'linear-gradient(135deg, #081021 0%, #0b1224 50%, #102a54 100%)',
    button: 'linear-gradient(90deg, #0077ff, #00c2b8)',
    ctaRed: 'linear-gradient(90deg, #ff003c, #ff6a00)',
    glow: 'radial-gradient(circle at 50% 0%, rgba(0,194,184,0.15), transparent 70%)',
  },

  /* ---------- Typography ---------- */
  fonts: {
    heading: "'Sora', sans-serif",
    body: "'DM Sans', 'Inter', system-ui, sans-serif",
  },

  /* ---------- Border Radius ---------- */
  radius: {
    card: '16px',
    button: '10px',
  },

  /* ---------- Global Padding ---------- */
  padding: 'clamp(16px, 3vw, 32px)',

  /* ---------- Shadows ---------- */
  shadows: {
    soft: '0 4px 20px rgba(0, 0, 0, 0.25)',
    blueGlow: '0 0 20px rgba(0, 119, 255, 0.35)',
    redGlow: '0 0 20px rgba(255, 0, 60, 0.35)',
  },
}

/* ---------- Theme Type ---------- */
export type ThemeType = typeof theme