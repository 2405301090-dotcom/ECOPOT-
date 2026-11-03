import React from 'react';

export default function Reviews() {
  const reviews = [
    {
      stars: '★★★★★',
      quote: '"I replaced all my plastic pots with EcoPots and my plants have never been happier. The difference in root health is remarkable!"',
      avatar: 'SA',
      author: 'Sarah A.',
      role: 'Urban Gardener'
    },
    {
      stars: '★★★★★',
      quote: '"Beautiful craftsmanship and knowing they\'re sustainable makes me love them even more. The bamboo planters are stunning on my patio."',
      avatar: 'MK',
      author: 'Michael K.',
      role: 'Landscape Designer'
    },
    {
      stars: '★★★★★',
      quote: '"The seed starter kit is genius! I just plant the whole pot into the ground — no transplant shock. My seedling survival rate went way up."',
      avatar: 'PL',
      author: 'Priya L.',
      role: 'Home Gardener'
    }
  ];

  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Reviews</span>
          <h2>What Our Customers Say</h2>
        </div>
        <div className="testimonial-grid">
          {reviews.map((r, idx) => (
            <div key={idx} className="testimonial-card fade-in visible">
              <div className="stars">{r.stars}</div>
              <p>{r.quote}</p>
              <div className="testimonial-author">
                <div className="author-avatar">{r.avatar}</div>
                <div>
                  <strong>{r.author}</strong>
                  <span>{r.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

