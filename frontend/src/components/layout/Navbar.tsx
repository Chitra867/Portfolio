import { useRef, useState } from 'react'
import { profile } from '../../data/profile'
import './Navbar.css'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="site-header" id="top">
      <nav
        className="navbar"
        aria-label="Main navigation"
        onKeyDown={(event) => {
          if (event.key === 'Escape' && isMenuOpen) {
            event.preventDefault()
            closeMenu()
            menuButtonRef.current?.focus()
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            closeMenu()
          }
        }}
      >
        <a className="navbar-brand" href="#top" onClick={closeMenu}>
          {profile.firstName}<span>.</span>
        </a>

        <button
          ref={menuButtonRef}
          className="navbar-menu-toggle"
          type="button"
          aria-controls="navbar-links"
          aria-expanded={isMenuOpen}
          aria-label={
            isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>

        <div
          id="navbar-links"
          className={`navbar-links ${isMenuOpen ? 'is-open' : ''}`}
        >
          <a className="navbar-link" href="#about" onClick={closeMenu}>
            About
          </a>

          <a className="navbar-link" href="#projects" onClick={closeMenu}>
            Projects
          </a>

          <a className="navbar-link" href="#skills" onClick={closeMenu}>
            Skills
          </a>

          <a
            className="navbar-link"
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            GitHub
          </a>

          <a
            className="button button-primary navbar-contact"
            href="#contact"
            onClick={closeMenu}
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  )
}