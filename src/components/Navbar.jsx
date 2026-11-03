import React, { useState, useEffect } from 'react';

export default function Navbar({ cartCount, onOpenCart }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} id="navbar">
      <div className="container nav-container">
        <a href="#home" className="logo" onClick={closeMobileMenu}>
          <span className="logo-icon">🌿</span> EcoPot
        </a>

        <ul className={`nav-links ${mobileMenuOpen ? 'active' : ''}`} id="navLinks">
          <li><a href="#home" onClick={closeMobileMenu}>Home</a></li>
          <li><a href="#about" onClick={closeMobileMenu}>About</a></li>
          <li><a href="#products" onClick={closeMobileMenu}>Products</a></li>
          <li><a href="#benefits" onClick={closeMobileMenu}>Benefits</a></li>
          <li><a href="#process" onClick={closeMobileMenu}>How It's Made</a></li>
          <li><a href="#testimonials" onClick={closeMobileMenu}>Reviews</a></li>
          <li><a href="#contact" onClick={closeMobileMenu}>Contact</a></li>
        </ul>

        <div className="nav-actions">
          <button 
            className="cart-toggle-btn" 
            id="cartToggleBtn" 
            aria-label="Open Shopping Cart"
            onClick={onOpenCart}
          >
            <span className="cart-btn-icon">🛒</span>
            <span className="cart-btn-label">Cart</span>
            <span className="cart-count-badge" id="navCartCount">{cartCount}</span>
          </button>

          <button 
            className={`nav-toggle ${mobileMenuOpen ? 'active' : ''}`} 
            id="navToggle" 
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen(prev => !prev)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}

