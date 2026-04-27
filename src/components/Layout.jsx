import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import logo from '../images/logo.PNG'
import JsonLdOrganization from './JsonLdOrganization'
import PreFooterCta from './PreFooterCta'
import SiteFooter from './SiteFooter'
import './Layout.css'

const navItems = [
  { to: '/', label: 'Accueil' },
  { to: '/produits', label: 'Produits' },
  { to: '/distribution-service', label: 'Distribution & Service' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
]

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const showPreFooterCta = location.pathname === '/'
  const handleTopNavClick = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <JsonLdOrganization />
      <header className="site-header">
        <div className="site-header__inner">
          <Link to="/" className="site-logo" onClick={handleTopNavClick}>
            <img
              src={logo}
              alt="Logo SOCAVIN"
              className="site-logo__img"
              width={220}
              height={120}
            />
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="nav-toggle__bar" />
            <span className="nav-toggle__bar" />
            <span className="nav-toggle__bar" />
          </button>

          <nav
            id="site-nav"
            className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`}
          >
            <ul className="site-nav__list">
              {navItems.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      `site-nav__link ${isActive ? 'site-nav__link--active' : ''}`
                    }
                    onClick={handleTopNavClick}
                    end={to === '/'}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main key={location.pathname} className="site-main">
        {children}
      </main>

      <div className="site-bottom">
        {showPreFooterCta && <PreFooterCta />}
        <SiteFooter />
      </div>
    </>
  )
}
