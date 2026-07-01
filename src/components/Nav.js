import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/#about', label: 'About' },
  { to: '/#menu', label: 'Menu' },
  { to: '/booking', label: 'Reservations' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav" aria-label="Primary">
      <button
        type="button"
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="primary-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span aria-hidden="true">{open ? '✕' : '☰'}</span>
      </button>
      <ul id="primary-menu" className={`nav__list ${open ? 'nav__list--open' : ''}`}>
        {LINKS.map((link) => (
          <li key={link.label}>
            <NavLink
              to={link.to}
              className={({ isActive }) => (isActive ? 'nav__link nav__link--active' : 'nav__link')}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
