import React, { useState, useEffect } from 'react';

export default function BackToTop({ cartCount, onOpenCart }) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <button 
        className="floating-cart-btn" 
        id="floatingCartBtn" 
        aria-label="View Shopping Cart"
        onClick={onOpenCart}
      >
        <span className="floating-cart-icon">🛒</span>
        <span className="floating-cart-badge" id="floatingCartBadge">{cartCount}</span>
      </button>

      <button 
        className={`back-to-top ${showBackToTop ? 'visible' : ''}`} 
        id="backToTop" 
        aria-label="Back to top"
        onClick={scrollToTop}
      >
        ↑
      </button>
    </>
  );
}

