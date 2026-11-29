import React, { useState } from 'react';
import { subscribeNewsletter } from '../services/api';

export default function Newsletter({ onNotify }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);

    try {
      const response = await subscribeNewsletter(email);
      setSubscribed(true);
      setEmail('');
      onNotify(response.message || '🌱 Welcome to the eco family! Check your inbox for 15% off.');

      setTimeout(() => {
        setSubscribed(false);
      }, 3500);
    } catch (err) {
      console.error('Newsletter error:', err);
      onNotify(err.message || '🌱 Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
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
                disabled={isSubmitting}
              />
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isSubmitting}
                style={
                  subscribed 
                    ? { background: '#2d5a3a', color: '#fff' } 
                    : isSubmitting 
                    ? { opacity: 0.75, cursor: 'not-allowed' } 
                    : {}
                }
              >
                {subscribed ? '✓ Subscribed!' : isSubmitting ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
            <p className="newsletter-note">No spam, ever. Unsubscribe anytime. 🌎</p>
          </div>
        </div>
      </div>
    </section>
  );
}
