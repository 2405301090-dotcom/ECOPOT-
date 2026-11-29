import React from 'react';

export default function Benefits() {
  const benefits = [
    {
      icon: '🌍',
      title: 'Zero Plastic Waste',
      desc: 'Every EcoPot replaces a plastic pot that would sit in a landfill for 500+ years. Our pots return to the earth naturally.'
    },
    {
      icon: '🌬️',
      title: 'Breathable Walls',
      desc: 'Unlike plastic, our pots allow air to reach the roots, preventing root rot and promoting stronger, healthier plant growth.'
    },
    {
      icon: '💧',
      title: 'Natural Moisture Control',
      desc: 'The organic fibers naturally regulate moisture, reducing overwatering and keeping your plants perfectly hydrated.'
    },
    {
      icon: '🐛',
      title: 'Chemical-Free',
      desc: 'No harmful dyes, chemicals, or synthetic coatings. Safe for edible plants, kids, and pets.'
    },
    {
      icon: '🌡️',
      title: 'Temperature Regulation',
      desc: 'Natural materials insulate roots against extreme heat and cold, extending the growing season.'
    },
    {
      icon: '🤝',
      title: 'Fair Trade Crafted',
      desc: 'Every pot is handmade by artisan communities who are paid fair wages and work in safe conditions.'
    }
  ];

  return (
    <section className="section benefits" id="benefits">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Why EcoPot?</span>
          <h2>Better for Plants. Better for Earth.</h2>
          <p>Discover why thousands of gardeners are making the switch.</p>
        </div>
        <div className="benefits-grid">
          {benefits.map((b, idx) => (
            <div key={idx} className="benefit-card fade-in visible">
              <div className="benefit-icon">{b.icon}</div>
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

