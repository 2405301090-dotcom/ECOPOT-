import React, { useState } from 'react';
import { submitContact } from '../services/api';

export default function Contact({ onNotify }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await submitContact(formData);
      setIsSent(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      onNotify(response.message || '📬 Message sent! We will reply within 24 hours.');

      setTimeout(() => {
        setIsSent(false);
      }, 3000);
    } catch (err) {
      console.error('Contact form submission error:', err);
      onNotify(`⚠️ ${err.message || 'Failed to send message. Please try again.'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Get in Touch</span>
          <h2>We'd Love to Hear From You</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <div>
                <strong>Visit Us</strong>
                <p>42 Green Lane, Eco District<br />Portland, OR 97201</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <div>
                <strong>Email Us</strong>
                <p>hello@ecopot.com</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <div>
                <strong>Call Us</strong>
                <p>+1 (503) 555-0142</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">⏰</span>
              <div>
                <strong>Hours</strong>
                <p>Mon–Fri: 9am–6pm PST<br />Sat: 10am–4pm PST</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  placeholder="Your name" 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                  disabled={isSubmitting}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="your@email.com" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                  disabled={isSubmitting}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input 
                type="text" 
                id="subject" 
                placeholder="What's this about?" 
                value={formData.subject}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea 
                id="message" 
                rows="5" 
                placeholder="Tell us how we can help..." 
                value={formData.message}
                onChange={handleChange}
                required
                disabled={isSubmitting}
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="btn btn-primary btn-full"
              disabled={isSubmitting}
              style={
                isSent 
                  ? { background: '#2d5a3a' } 
                  : isSubmitting 
                  ? { opacity: 0.75, cursor: 'not-allowed' } 
                  : {}
              }
            >
              {isSent ? '✓ Message Sent!' : isSubmitting ? 'Sending Message...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
