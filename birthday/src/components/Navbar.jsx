import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const LINKS = [
  { hash: 'why', label: 'Why I Love You' },
  { hash: 'gallery', label: 'Gallery' },
  { hash: 'letter', label: 'Your Letter' },
  { hash: 'fun', label: 'Celebrate' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const hrefFor = (hash) => (location.pathname === '/' ? `#${hash}` : `/#${hash}`);

  return (
    <header className="navbar">
      <nav className="navbar__inner" aria-label="Main navigation">
        <Link to="/" className="navbar__brand" onClick={() => setOpen(false)}>
          ♥ For Pratiksha
        </Link>

        <button
          type="button"
          className="navbar__toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <span />
          <span />
          <span />
        </button>

        <ul id="nav-menu" className={`navbar__links ${open ? 'navbar__links--open' : ''}`}>
          {LINKS.map((link) => (
            <li key={link.hash}>
              <a href={hrefFor(link.hash)} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
