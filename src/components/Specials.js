import React from 'react';

const SPECIALS = [
  {
    id: 'greek-salad',
    name: 'Greek Salad',
    price: '$12.99',
    description: 'Crisp lettuce, peppers, olives, feta and our house dressing.',
  },
  {
    id: 'bruschetta',
    name: 'Bruschetta',
    price: '$5.99',
    description: 'Grilled bread rubbed with garlic, topped with olive oil and salt.',
  },
  {
    id: 'lemon-dessert',
    name: 'Lemon Dessert',
    price: '$5.00',
    description: "Family recipe, made with fresh-squeezed lemons.",
  },
];

export default function Specials() {
  return (
    <section className="specials" id="menu" aria-labelledby="specials-heading">
      <div className="specials__header">
        <h2 id="specials-heading">This week's specials!</h2>
      </div>
      <ul className="specials__grid">
        {SPECIALS.map((item) => (
          <li key={item.id} className="specials__card">
            <h3>{item.name}</h3>
            <p className="specials__price">{item.price}</p>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
