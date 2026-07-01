import React from 'react';
import { Link } from 'react-router-dom';
import Nav from './Nav';

export default function Header() {
  return (
    <header className="header">
      <div className="header__bar">
        <Link to="/" className="header__brand" aria-label="Little Lemon home">
          <span className="header__brand-name">Little Lemon</span>
        </Link>
        <Nav />
      </div>
    </header>
  );
}
