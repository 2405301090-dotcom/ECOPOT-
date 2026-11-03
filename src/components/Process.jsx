import React from 'react';

export default function Process() {
  const steps = [
    {
      number: '01',
      title: 'Source',
      desc: 'We collect agricultural byproducts — coconut husks, rice hulls, and bamboo offcuts — from local farms. Nothing goes to waste.'
    },
    {
      number: '02',
      title: 'Process',
      desc: 'Raw materials are cleaned, shredded, and mixed with natural binding agents like cassava starch and natural latex.'
    },
    {
      number: '03',
      title: 'Mold & Shape',
      desc: 'Artisans hand-press the mixture into molds, creating each pot with care and attention to detail.'
    },
    {
      number: '04',
      title: 'Dry & Cure',
      desc: 'Pots are sun-dried naturally — no energy-intensive kilns. This gives each pot its unique texture and character.'
    },
    {
      number: '05',
      title: 'Ship Sustainably',
      desc: 'We use recycled cardboard packaging with zero plastic. Shipping is carbon-offset through our reforestation partners.'
    }
  ];

  return (
    <section className="section process" id="process">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Our Process</span>
          <h2>From Farm to Your Home</h2>
          <p>Every EcoPot goes through a mindful, low-impact production process.</p>
        </div>
        <div className="process-timeline">
          {steps.map((s, idx) => (
            <div key={idx} className="process-step fade-in visible">
              <div className="step-number">{s.number}</div>
              <div className="step-content">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

