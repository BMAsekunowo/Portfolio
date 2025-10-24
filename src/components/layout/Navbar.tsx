import React, { useEffect, useState, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FiLinkedin, FiGithub, FiMail, FiX, FiMenu } from 'react-icons/fi'
import '../../styles/Navbar.css'

const Header = () => {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  /* =========================================
     SMOOTH SCROLL HANDLER
     - Scrolls to target section by ID
  ========================================= */
  const scrollToSection = useCallback((id: string) => {
    const section = document.getElementById(id)
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  /* =========================================
     AUTO-CLOSE DRAWER ON ROUTE CHANGE
  ========================================= */
  useEffect(() => setOpen(false), [location.pathname])

  /* =========================================
     BODY SCROLL LOCK (Safe for iOS & Android)
  ========================================= */
  useEffect(() => {
    const html = document.documentElement
    const body = document.body

    if (open) {
      body.classList.add('menu-open')
      html.style.overscrollBehavior = 'none'
    } else {
      body.classList.remove('menu-open')
      html.style.overscrollBehavior = ''
    }

    // Cleanup on unmount or when closing drawer
    return () => {
      body.classList.remove('menu-open')
      html.style.overscrollBehavior = ''
    }
  }, [open])

  /* =========================================
     NAVIGATION CLICK HANDLER
     - Closes drawer then scrolls to section
  ========================================= */
  const handleNavClick = (id: string) => {
    setOpen(false)
    requestAnimationFrame(() => scrollToSection(id))
  }

  /* =========================================
     COMPONENT RENDER
  ========================================= */
  return (
    <header className="header">
      <div className="header-container">
        {/* ---------- Logo ---------- */}
        <div className="logo" onClick={() => handleNavClick('home')}>
          <span className="logo-main">Boluwatife</span>
          <span className="logo-accent">Asekunowo.</span>
        </div>

        {/* ---------- Desktop Navigation ---------- */}
        <nav className="nav-links">
          <Link to="/" onClick={() => handleNavClick('home')}>Home</Link>
          <Link to="/" onClick={() => handleNavClick('about')}>About</Link>
          <Link to="/" onClick={() => handleNavClick('projects')}>Projects</Link>
          <Link to="/" onClick={() => handleNavClick('contact')}>Contact</Link>
        </nav>

        {/* ---------- Desktop Social Icons ---------- */}
        <div className="socials">
          <a
            href="https://www.linkedin.com/in/boluwatife-asekunowo-60956133a/"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
          >
            <FiLinkedin />
          </a>
          <a
            href="https://github.com/BMAsekunowo"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
          >
            <FiGithub />
          </a>
          <a href="mailto:bm.asekunowo@gmail.com" title="Email">
            <FiMail />
          </a>
        </div>

        {/* ---------- Mobile Hamburger Button ---------- */}
        <button
          className="hamburger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(v => !v)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* ---------- Mobile Backdrop ---------- */}
      <div
        className={`nav-backdrop ${open ? 'show' : ''}`}
        onClick={() => setOpen(false)}
      />

      {/* ---------- Drawer (Mobile Menu) ---------- */}
      <aside
        className={`nav-drawer ${open ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
      >
        <nav className="drawer-content" onClick={(e) => e.stopPropagation()}>
          <button
            className="drawer-close"
            title="Close menu"
            onClick={() => setOpen(false)}
          >
            <FiX />
          </button>

          <a onClick={() => handleNavClick('home')}>Home</a>
          <a onClick={() => handleNavClick('about')}>About</a>
          <a onClick={() => handleNavClick('projects')}>Projects</a>
          <a onClick={() => handleNavClick('contact')}>Contact</a>

          <div className="drawer-socials">
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn Profile"
            >
              <FiLinkedin />
            </a>
            <a
              href="https://github.com/BMAsekunowo"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub Profile"
            >
              <FiGithub />
            </a>
            <a href="mailto:bm.asekunowo@gmail.com" title="Send Email">
              <FiMail />
            </a>
          </div>
        </nav>
      </aside>
    </header>
  )
}

export default Header