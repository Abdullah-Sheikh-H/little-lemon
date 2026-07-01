import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">Little Lemon</div>
        <nav aria-label="Footer">
          <ul className="footer__list">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/booking">Reservations</Link>
            </li>
          </ul>
        </nav>
        <address className="footer__contact">
          123 Olive Grove Lane, Chicago, IL
          <br />
          (312) 555-0142
        </address>
        <p className="footer__copy">&copy; {new Date().getFullYear()} Little Lemon. All rights reserved.</p>
      </div>
    </footer>
  );
}
