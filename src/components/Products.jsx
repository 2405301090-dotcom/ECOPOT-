import React, { useState, useEffect } from 'react';
import { PRODUCTS } from '../data/products';
import { getProducts } from '../services/api';

export default function Products({ onAddToCart }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [products, setProducts] = useState(PRODUCTS);
  const [failedImages, setFailedImages] = useState({});
  const [loading, setLoading] = useState(false);

  const filterTabs = [
    { label: 'All', value: 'all' },
    { label: 'Indoor', value: 'indoor' },
    { label: 'Outdoor', value: 'outdoor' },
    { label: 'Hanging', value: 'hanging' },
    { label: 'Seed Starters', value: 'seed-starter' },
  ];

  // Fetch products from backend with graceful fallback
  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await getProducts(activeFilter);
        if (isMounted && response?.data && Array.isArray(response.data)) {
          // Map MongoDB _id to id so cart state management functions seamlessly
          const mapped = response.data.map(p => ({
            ...p,
            id: p._id || p.id
          }));
          setProducts(mapped);
        }
      } catch (err) {
        // Fallback to local dataset if backend is offline or during initial startup
        if (isMounted) {
          const fallback = activeFilter === 'all'
            ? PRODUCTS
            : PRODUCTS.filter(p => p.category === activeFilter);
          setProducts(fallback);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, [activeFilter]);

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
          {products.map(product => {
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
