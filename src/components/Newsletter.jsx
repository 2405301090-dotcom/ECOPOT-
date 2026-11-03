import React, { useState } from 'react';

export default function Newsletter({ onNotify }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    setSubscribed(true);
    setEmail('');
    onNotify('🌱 Welcome to the eco family! Check your inbox for 15% off.');

    setTimeout(() => {
      setSubscribed(false);
    }, 3500);
  };

  return (
    <section className="section newsletter">
      <div className="container">
        <div className="newsletter-box">
          <div className="newsletter-content">
            <h2>🌿 Join the Green Movement</h2>
            <p>Get 15% off your first order plus eco-living tips, new product alerts, and exclusive offers.</p>
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
              <button 
                type="submit" 
                className="btn btn-primary"
                style={subscribed ? { background: '#2d5a3a', color: '#fff' } : {}}
              >
                {subscribed ? '✓ Subscribed!' : 'Subscribe'}
              </button>
            </form>
            <p className="newsletter-note">No spam, ever. Unsubscribe anytime. 🌎</p>
          </div>
        </div>
      </div>
    </section>
  );
}

