import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BUSINESS } from '../data/business';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/experiences', label: 'Experiences' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/upcoming-treks', label: 'Upcoming Treks' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' }
];

export default function Navbar({ onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navClass = `navbar ${scrolled || !isHome ? 'navbar--scrolled' : ''}`;

  return (
    <>
      <header className={navClass}>
        <div className="container navbar__inner">
          <Link to="/" className="navbar__brand" aria-label={BUSINESS.name}>
            <span className="navbar__logo-main">{BUSINESS.shortName}</span>
            <span className="navbar__logo-sub">{BUSINESS.subLabel}</span>
          </Link>

          <nav className="navbar__links" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="btn btn-primary navbar__cta"
              onClick={() => onOpenBooking()}
            >
              Book Your Adventure
            </button>
            <button
              type="button"
              className="navbar__toggle"
              aria-label="Open navigation menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <div className="mobile-menu__head">
            <div className="navbar__brand">
              <span className="navbar__logo-main">{BUSINESS.shortName}</span>
              <span className="navbar__logo-sub">{BUSINESS.subLabel}</span>
            </div>
            <button
              type="button"
              className="navbar__toggle"
              style={{ display: 'inline-flex' }}
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
            >
              <X size={22} />
            </button>
          </div>

          <div className="mobile-menu__links">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="mobile-menu__link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={() => {
              setMenuOpen(false);
              onOpenBooking();
            }}
          >
            Book Your Adventure
          </button>
        </div>
      )}
    </>
  );
}
