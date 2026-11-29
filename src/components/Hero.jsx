import React, { useEffect, useState } from 'react';

export default function Hero() {
  const [stats, setStats] = useState({ pots: 0, customers: 0, eco: 0 });

  useEffect(() => {
    const duration = 1800;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = Math.min(step / steps, 1);
      // easeOutQuad
      const eased = 1 - (1 - progress) * (1 - progress);

      setStats({
        pots: Math.floor(50000 * eased),
        customers: Math.floor(12000 * eased),
        eco: Math.floor(100 * eased)
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <p className="hero-tag">🌱 100% Biodegradable &amp; Sustainable</p>
        <h1>Beautiful Pots.<br />Zero Guilt.</h1>
        <p className="hero-desc">
          Hand-crafted eco-friendly pots made from natural, renewable materials. Nurture your plants and the planet at the same time.
        </p>
        <div className="hero-actions">
          <a href="#products" className="btn btn-primary">Shop Collection</a>
          <a href="#about" className="btn btn-outline">Learn More</a>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-num">{stats.pots.toLocaleString()}</span>+
            <span className="stat-label">Pots Sold</span>
          </div>
          <div className="stat">
            <span className="stat-num">{stats.customers.toLocaleString()}</span>+
            <span className="stat-label">Happy Customers</span>
          </div>
          <div className="stat">
            <span className="stat-num">{stats.eco}</span>%
            <span className="stat-label">Eco-Friendly</span>
          </div>
        </div>
      </div>
      <div className="hero-scroll">
        <a href="#about" aria-label="Scroll to About section"><span></span></a>
      </div>
    </section>
  );
}

