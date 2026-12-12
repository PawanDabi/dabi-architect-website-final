import { useEffect, useState, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    let lastY = window.scrollY

    const onScroll = () => {
      const currentY = window.scrollY
      setScrolled(currentY > 40)
      if (currentY > lastY && currentY > 120) {
        setHidden(true)
      } else {
        setHidden(false)
      }
      lastY = currentY
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false)
    document.body.style.overflow = ''
    document.documentElement.style.overflow = ''
  }, [location])

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => {
      const next = !prev
      document.body.style.overflow = next ? 'hidden' : ''
      document.documentElement.style.overflow = next ? 'hidden' : ''
      return next
    })
  }, [])

  const isActive = (path) => location.pathname === path

  const navClass = `nav${scrolled ? ' scrolled' : ''}${hidden && !menuOpen ? ' nav--hidden' : ''}`

  return (
    <>
      <nav className={navClass} id="nav">
        <div className="nav__logo">
          <Link to="/">Dabi Architects<span>Creating Spaces Where Life Thrives</span></Link>
        </div>
        <button
          className={`nav__toggle${menuOpen ? ' open' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
        </button>
        <ul className="nav__links" id="navLinks">
          <li><Link to="/services" className={`nav__link${isActive('/services') ? ' nav__link--active' : ''}`}>Services</Link></li>
          <li><Link to="/about" className={`nav__link${isActive('/about') ? ' nav__link--active' : ''}`}>About</Link></li>
          <li><Link to="/projects" className={`nav__link${isActive('/projects') ? ' nav__link--active' : ''}`}>Projects</Link></li>
          <li><Link to="/contact" className="nav__link nav__link--cta">Let's Chat</Link></li>
        </ul>
      </nav>

      <div className={`nav__overlay${menuOpen ? ' open' : ''}`} id="navOverlay">
        <ul className="nav__overlay-links">
          <li><Link to="/services" className="overlay-link" data-num="01">Services</Link></li>
          <li><Link to="/about" className="overlay-link" data-num="02">About</Link></li>
          <li><Link to="/projects" className="overlay-link" data-num="03">Projects</Link></li>
          <li><Link to="/contact" className="overlay-link" data-num="04">Let's Chat</Link></li>
        </ul>
        <div className="nav__overlay-footer">
          <p>studio@dabiarchitects.com</p>
          <p>+44 (0)20 7123 4567</p>
        </div>
      </div>
    </>
  )
}
