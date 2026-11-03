import React, { useEffect, useState, useRef } from 'react';

export default function Impact() {
  const [counts, setCounts] = useState({ plastic: 0, artisans: 0, trees: 0, carbon: 0 });
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          const duration = 1600;
          const steps = 50;
          const interval = duration / steps;
          let step = 0;

          const timer = setInterval(() => {
            step++;
            const progress = Math.min(step / steps, 1);
            const eased = 1 - (1 - progress) * (1 - progress);

            setCounts({
              plastic: Math.floor(25 * eased),
              artisans: Math.floor(150 * eased),
              trees: Math.floor(5000 * eased),
              carbon: Math.floor(98 * eased),
            });

            if (step >= steps) {
              clearInterval(timer);
            }
          }, interval);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section className="section impact" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Our Impact</span>
          <h2>Numbers That Matter</h2>
        </div>
        <div className="impact-grid">
          <div className="impact-card fade-in visible">
            <div className="impact-number">{counts.plastic}</div>
            <p>Tons of plastic prevented from entering landfills</p>
          </div>
          <div className="impact-card fade-in visible">
            <div className="impact-number">{counts.artisans}</div>
            <p>Artisan families supported worldwide</p>
          </div>
          <div className="impact-card fade-in visible">
            <div className="impact-number">{counts.trees.toLocaleString()}</div>
            <p>Trees planted through our reforestation program</p>
          </div>
          <div className="impact-card fade-in visible">
            <div className="impact-number">{counts.carbon}%</div>
            <p>Percent of our supply chain is carbon-neutral</p>
          </div>
        </div>
      </div>
    </section>
  );
}

