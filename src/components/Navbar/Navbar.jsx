import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'Contact', to: '/contact', isButton: true },
]

export default function Navbar({ theme, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false)
  const isDark = theme === 'dark'

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768) setIsOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <header className="navbar-wrap">
      <div className="navbar navbar--pill">
        <Link to="/" className="navbar__brand" onClick={() => setIsOpen(false)}>
          <span className="navbar__logo">LJB</span>
        </Link>

        <nav className={`navbar__links ${isOpen ? 'navbar__links--open' : ''}`} aria-label="Primary">
          {NAV_LINKS.map((link) =>
            link.isButton ? (
              <NavLink
                key={link.to}
                to={link.to}
                className="navbar__btn-contact"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </NavLink>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </NavLink>
            )
          )}

          <button
            type="button"
            className="navbar__theme-btn navbar__theme-btn--inside"
            onClick={onToggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            <span aria-hidden="true">{isDark ? '☀' : '☾'}</span>
          </button>
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__theme-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            <span aria-hidden="true">{isDark ? '☀' : '☾'}</span>
            <span className="navbar__theme-label">{isDark ? 'Light' : 'Dark'}</span>
          </button>

          <button
            type="button"
            className={`navbar__hamburger ${isOpen ? 'navbar__hamburger--open' : ''}`}
            onClick={() => setIsOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
