import { createGlobalStyle } from 'styled-components'
import { theme } from './theme'

/* =========================================
   GLOBAL STYLES
   Project-wide base resets, typography,
   buttons, cards, and layout helpers.
========================================= */
export const GlobalStyles = createGlobalStyle`
  /* ---------- Reset & Base ---------- */
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body {
    height: 100%;
    font-family: ${({ theme }) => theme.fonts.body};
    background: ${({ theme }) => theme.colors.bg};
    color: ${({ theme }) => theme.colors.textMain};
    line-height: 1.6;
    scroll-behavior: smooth;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${({ theme }) => theme.fonts.heading};
    color: ${({ theme }) => theme.colors.textMain};
    letter-spacing: 0.5px;
  }

  a {
    color: inherit;
    text-decoration: none;
    transition: all 0.25s ease;
  }

  a:hover {
    color: ${({ theme }) => theme.colors.accent};
    text-shadow: 0 0 8px ${({ theme }) => theme.colors.accent}33;
  }

  /* ---------- Layout Helpers ---------- */
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 ${({ theme }) => theme.padding};
  }

  /* ---------- Buttons ---------- */
  .btn {
    display: inline-block;
    font-weight: 600;
    padding: 0.9rem 1.4rem;
    border-radius: ${({ theme }) => theme.radius.button};
    border: 1px solid ${({ theme }) => theme.colors.accent};
    background: ${({ theme }) => theme.gradients.button};
    color: ${({ theme }) => theme.colors.textMain};
    box-shadow: ${({ theme }) => theme.shadows.blueGlow};
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .btn:hover {
    background: ${({ theme }) => theme.gradients.ctaRed};
    box-shadow: ${({ theme }) => theme.shadows.redGlow};
  }

  .btn--ghost {
    background: transparent;
    border-color: ${({ theme }) => theme.colors.accent};
  }

  /* ---------- Cards ---------- */
  .card {
    background: ${({ theme }) => theme.colors.surface};
    border-radius: ${({ theme }) => theme.radius.card};
    border: 1px solid ${({ theme }) => theme.colors.border};
    box-shadow: ${({ theme }) => theme.shadows.soft};
    padding: ${({ theme }) => theme.padding};
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .card:hover {
    transform: translateY(-3px);
    box-shadow: ${({ theme }) => theme.shadows.blueGlow};
  }

  /* ---------- Hero Background ---------- */
  .hero-bg {
    background: ${({ theme }) => theme.gradients.hero};
    position: relative;
    overflow: hidden;
  }

  .hero-bg::before {
    content: '';
    position: absolute;
    inset: 0;
    background: ${({ theme }) => theme.gradients.glow};
    z-index: 0;
  }

  /* ---------- Utility Colors ---------- */
  .text-muted {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  .highlight {
    color: ${({ theme }) => theme.colors.highlight};
  }
`