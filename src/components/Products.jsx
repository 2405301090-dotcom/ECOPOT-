import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';

export default function Products({ onAddToCart }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [failedImages, setFailedImages] = useState({});

  const filterTabs = [
    { label: 'All', value: 'all' },
    { label: 'Indoor', value: 'indoor' },
    { label: 'Outdoor', value: 'outdoor' },
    { label: 'Hanging', value: 'hanging' },
    { label: 'Seed Starters', value: 'seed-starter' },
  ];

  const filteredProducts = activeFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeFilter);

  const handleImgError = (id) => {
    setFailedImages(prev => ({ ...prev, [id]: true }));
  };

  return (
    <section className="section products" id="products">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Our Collection</span>
          <h2>Handcrafted with Love</h2>
          <p>Each pot is unique, sustainable, and designed to make your green space shine.</p>
        </div>

        {/* Category Filters */}
        <div className="product-filters">
          {filterTabs.map(tab => (
            <button
              key={tab.value}
              className={`filter-btn ${activeFilter === tab.value ? 'active' : ''}`}
              data-filter={tab.value}
              onClick={() => setActiveFilter(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="product-grid" id="productGrid">
          {filteredProducts.map(product => {
            const isImageFailed = failedImages[product.id];

            return (
              <div 
                key={product.id} 
                className="product-card fade-in visible" 
                data-category={product.category} 
                data-id={product.id}
              >
                {product.badge && (
                  <div className={`product-badge ${product.badge === 'Eco Pick' ? 'eco' : ''}`}>
                    {product.badge}
                  </div>
                )}

                <div className="product-image-container">
                  {!isImageFailed ? (
                    <img
                      src={product.img}
                      alt={product.title}
                      className="product-real-img"
                      loading="lazy"
                      onError={() => handleImgError(product.id)}
                    />
                  ) : (
                    <div 
                      className="product-fallback-box"
                      style={{ background: 'linear-gradient(135deg, #a8d5a2, #6b9e6b)' }}
                    >
                      <div className="product-fallback-emoji">{product.emoji || '🪴'}</div>
                      <div className="product-fallback-text">Eco Handcrafted Pot</div>
                    </div>
                  )}
                </div>

                <div className="product-info">
                  <span className="product-category">
                    {product.category === 'seed-starter' ? 'Seed Starter' : product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                  </span>
                  <h3 className="product-title">{product.title}</h3>
                  <p>{product.desc}</p>
                  <div className="product-footer">
                    <span className="product-price">${product.price.toFixed(2)}</span>
                    <button 
                      className="btn btn-sm btn-add-cart" 
                      onClick={() => onAddToCart(product)}
                      aria-label={`Add ${product.title} to cart`}
                    >
                      <span>🛒</span> Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

