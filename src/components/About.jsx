import React, { useState } from 'react';

export default function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Our Story</span>
          <h2>Rooted in Sustainability</h2>
          <p>We believe every plant deserves a home that doesn't cost the Earth — literally.</p>
        </div>
        <div className="about-grid">
          <div className="about-image">
            <div className="about-img-frame">
              {!imgError ? (
                <img 
                  src="https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=900&q=80" 
                  alt="Hands nurturing plant in sustainable eco pot" 
                  className="about-img" 
                  id="aboutImg"
                  loading="lazy"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="about-img-placeholder">
                  <div className="eco-illustration">
                    <div className="pot-svg">
                      <svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" style={{ width: '200px', height: 'auto' }}>
                        <ellipse cx="100" cy="200" rx="60" ry="12" fill="#c8b99a" opacity="0.3"/>
                        <path d="M50 100 L60 190 Q100 200 140 190 L150 100 Z" fill="#d4a574" stroke="#b8956a" strokeWidth="2"/>
                        <path d="M50 100 Q100 85 150 100 Q100 115 50 100" fill="#c49564"/>
                        <path d="M100 95 Q95 60 85 40 Q80 30 90 25 Q95 22 100 30 Q105 22 110 25 Q120 30 115 40 Q105 60 100 95" fill="#4a7c59"/>
                        <path d="M100 80 Q80 55 65 50 Q55 47 60 40 Q63 35 70 42 Q80 50 100 80" fill="#5a9c6a"/>
                        <path d="M100 80 Q120 55 135 50 Q145 47 140 40 Q137 35 130 42 Q120 50 100 80" fill="#5a9c6a"/>
                      </svg>
                    </div>
                  </div>
                </div>
              )}
              <div className="about-eco-badge">
                <span className="badge-icon">🌿</span>
                <span>100% Plastic-Free Craftsmanship</span>
              </div>
            </div>
          </div>

          <div className="about-text">
            <h3>From Nature, For Nature</h3>
            <p>
              EcoPot was founded in 2022 with a simple mission: replace plastic plant pots with beautiful, biodegradable alternatives. Every pot we create is made from sustainably sourced materials — coconut coir, rice husk, bamboo fiber, and organic clay.
            </p>
            <p>
              Unlike plastic pots that persist in landfills for centuries, our pots naturally decompose, enriching the soil they return to. And because they're breathable, your plants actually grow healthier in them.
            </p>
            <div className="about-features">
              <div className="about-feature">
                <span className="feature-icon">♻️</span>
                <div>
                  <strong>100% Biodegradable</strong>
                  <p>Decomposes naturally within 2-5 years</p>
                </div>
              </div>
              <div className="about-feature">
                <span className="feature-icon">🌾</span>
                <div>
                  <strong>Natural Materials</strong>
                  <p>Made from coconut coir, rice husk &amp; bamboo</p>
                </div>
              </div>
              <div className="about-feature">
                <span className="feature-icon">💧</span>
                <div>
                  <strong>Plant-Friendly</strong>
                  <p>Breathable walls promote healthy root growth</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

