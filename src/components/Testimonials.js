import React from 'react';

const TESTIMONIALS = [
  { id: 1, name: 'Maria S.', rating: 5, quote: 'Best lemon dessert in town, every single time.' },
  { id: 2, name: 'James T.', rating: 5, quote: 'Booking online was quick and the food matched the hype.' },
  { id: 3, name: 'Priya R.', rating: 4, quote: 'Cozy spot, friendly staff, will absolutely be back.' },
];

export default function Testimonials() {
  return (
    <section className="testimonials" aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading">What people are saying</h2>
      <ul className="testimonials__grid">
        {TESTIMONIALS.map((t) => (
          <li key={t.id} className="testimonials__card">
            <p className="testimonials__rating" aria-label={`${t.rating} out of 5 stars`}>
              {'★'.repeat(t.rating)}
              {'☆'.repeat(5 - t.rating)}
            </p>
            <p>&ldquo;{t.quote}&rdquo;</p>
            <p className="testimonials__name">{t.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
