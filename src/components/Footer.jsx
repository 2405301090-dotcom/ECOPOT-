import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3><span className="logo-icon">🌿</span> EcoPot</h3>
            <p>Handcrafted, biodegradable plant pots made with love for your plants and the planet.</p>
            <div className="social-links">
              <a href="#home" aria-label="Instagram">📷</a>
              <a href="#home" aria-label="Facebook">📘</a>
              <a href="#home" aria-label="Twitter">🐦</a>
              <a href="#home" aria-label="Pinterest">📌</a>
            </div>
          </div>
          <div className="footer-links">
            <h4>Shop</h4>
            <ul>
              <li><a href="#products">All Products</a></li>
              <li><a href="#products">Indoor Pots</a></li>
              <li><a href="#products">Outdoor Planters</a></li>
              <li><a href="#products">Hanging Baskets</a></li>
              <li><a href="#products">Seed Starters</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">Our Story</a></li>
              <li><a href="#process">How It's Made</a></li>
              <li><a href="#about">Sustainability Report</a></li>
              <li><a href="#about">Careers</a></li>
              <li><a href="#about">Press Kit</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Support</h4>
            <ul>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#contact">Shipping Info</a></li>
              <li><a href="#contact">Returns &amp; Exchanges</a></li>
              <li><a href="#contact">Bulk Orders</a></li>
              <li><a href="#contact">Gift Cards</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 EcoPot. All rights reserved. Made with 💚 for the planet.</p>
        </div>
      </div>
    </footer>
  );
}

