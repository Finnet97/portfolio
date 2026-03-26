import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const handleNav = (href: string) => {
    setOpen(false);
    if (!isHome) {
      window.location.href = '/' + href;
      return;
    }
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="navbar">
      <div className="navbar__inner container">
        <Link to="/" className="navbar__logo" data-cursor="hover">
          <span className="navbar__logo-name">Tomás</span>
          <span className="navbar__logo-dot" />
        </Link>

        <div className="navbar__links">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              className="navbar__link"
              data-cursor="hover"
              onClick={() => handleNav(link.href)}
            >
              {link.label}
            </button>
          ))}
        </div>

        <button
          className={`navbar__burger ${open ? 'is-open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          data-cursor="hover"
        >
          <span />
          <span />
        </button>
      </div>

      <div className={`navbar__mobile ${open ? 'is-open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <button
            key={link.label}
            className="navbar__mobile-link"
            data-cursor="hover"
            onClick={() => handleNav(link.href)}
          >
            {link.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
