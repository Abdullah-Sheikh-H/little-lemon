import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="not-found" aria-labelledby="not-found-heading">
      <h1 id="not-found-heading">Page not found</h1>
      <p>Sorry, we couldn't find the page you were looking for.</p>
      <Link to="/" className="button button--primary">
        Back to home
      </Link>
    </section>
  );
}
