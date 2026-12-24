import { useState } from 'react'
import './Navbar.css'
import { Link, NavLink } from 'react-router-dom'

const navigationLinks = [
  { label: 'Home', path: '/' },
  { label: 'Kanji Collection', path: '/kanji' },
  { label: 'Flashcards', path: '/review' },
  { label: 'My Progress', path: '/progress' },
  { label: 'About Us', path: '/about' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  function toggleMenu() {
    setMenuOpen(!menuOpen)
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="navbar">
      <div className="navbar__container">

        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          <span className="navbar__mascot">🐱</span>
          <span className="navbar__brand-name">Kanji Sora</span>
        </Link>

        <button
          className="navbar__menu-button"
          type="button"
          onClick={toggleMenu}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="navbar-menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav
          id="navbar-menu"
          className={`navbar__menu ${menuOpen ? 'navbar__menu--open' : ''}`}
          aria-label="Main navigation"
        >
          {navigationLinks.map((link) => (
  <NavLink
    key={link.path}
    to={link.path}
    end={link.path === '/'}
    className={({ isActive }) =>
      `navbar__link ${isActive ? 'navbar__link--active' : ''}`
    }
    onClick={closeMenu}
  >
    {link.label}
  </NavLink>
))}
        </nav>

      </div>
    </header>
  )
}

export default Navbar
