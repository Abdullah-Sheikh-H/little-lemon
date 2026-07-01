import React from 'react';

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-heading">
      <div className="about__copy">
        <h2 id="about-heading">Little Lemon</h2>
        <p className="about__tagline">Chicago</p>
        <p>
          Founded by Mario and Adrian, Little Lemon is a charming neighborhood bistro serving
          simple recipes with the freshest ingredients straight from the market, complemented by
          a thoughtfully curated wine list.
        </p>
      </div>
      <div className="about__image" role="img" aria-label="The owners of Little Lemon in their kitchen">
        <div className="about__image-placeholder" aria-hidden="true">👩‍🍳</div>
      </div>
    </section>
  );
}
