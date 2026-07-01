import React from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__copy">
        <h1 id="hero-heading">Little Lemon</h1>
        <p className="hero__tagline">Chicago</p>
        <p className="hero__description">
          We are a family-owned Mediterranean restaurant, blending traditional recipes with a modern
          twist passed down through generations.
        </p>
        <Link to="/booking" className="button button--primary">
          Reserve a table
        </Link>
      </div>
      <div className="hero__image" role="img" aria-label="Plate of Mediterranean food at Little Lemon">
        <div className="hero__image-placeholder" aria-hidden="true">🍋</div>
      </div>
    </section>
  );
}
