import React from 'react';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onChangeQty,
  onRemoveItem,
  onClearCart,
  onOpenCheckout
}) {
  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <>
      <div 
        className={`cart-backdrop ${isOpen ? 'open' : ''}`} 
        id="cartBackdrop"
        onClick={onClose}
      ></div>

      <aside 
        className={`cart-drawer ${isOpen ? 'open' : ''}`} 
        id="cartDrawer" 
        aria-label="Shopping Cart Drawer"
      >
        <div className="cart-header">
          <div className="cart-title-wrap">
            <span className="cart-title-icon">🛒</span>
            <h3>Your Eco Cart</h3>
            <span className="cart-header-count" id="cartHeaderCount">
              ({totalCount} {totalCount === 1 ? 'item' : 'items'})
            </span>
          </div>
          <button 
            className="cart-close-btn" 
            id="closeCartBtn" 
            aria-label="Close Shopping Cart"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <div className="cart-eco-banner">
          <span>🌱</span> Every order funds 1 tree planted &amp; ships in 100% compostable packaging!
        </div>

        {/* Scrollable Items Container */}
        <div className="cart-items" id="cartItemsList">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🌱</div>
              <h4>Your cart is empty</h4>
              <p>Explore our handcrafted biodegradable pots and start your green journey.</p>
              <button 
                className="btn btn-sm" 
                onClick={() => {
                  onClose();
                  const productsEl = document.getElementById('products');
                  if (productsEl) productsEl.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Shop Eco Pots
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div className="cart-item" key={item.id}>
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="cart-item-img"
                  onError={(e) => {
                    e.currentTarget.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='68' height='68' viewBox='0 0 68 68'><rect width='68' height='68' fill='%23b5d6a7'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' font-size='28'>🪴</text></svg>";
                  }}
                />
                <div className="cart-item-details">
                  <div className="cart-item-title">{item.title}</div>
                  <div className="cart-item-price">${(item.price * item.qty).toFixed(2)}</div>
                  <div className="cart-item-controls">
                    <button 
                      className="qty-btn" 
                      onClick={() => onChangeQty(item.id, -1)} 
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="qty-value">{item.qty}</span>
                    <button 
                      className="qty-btn" 
                      onClick={() => onChangeQty(item.id, 1)} 
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button 
                  className="cart-item-remove" 
                  onClick={() => onRemoveItem(item.id)} 
                  aria-label={`Remove ${item.title} from cart`}
                >
                  🗑️
                </button>
              </div>
            ))
          )}
        </div>

        {/* Summary & Checkout Footer */}
        <div className="cart-footer" id="cartFooter">
          <div className="cart-summary-line">
            <span>Subtotal</span>
            <span className="summary-val" id="cartSubtotal">${subtotal.toFixed(2)}</span>
          </div>
          <div className="cart-summary-line">
            <span>Eco Packaging &amp; Shipping</span>
            <span className="summary-badge green">FREE</span>
          </div>
          <div className="cart-summary-line">
            <span>Carbon Offset</span>
            <span className="summary-badge green">$0.00 Included</span>
          </div>
          <div className="cart-summary-total">
            <span>Estimated Total</span>
            <span className="total-val" id="cartTotal">${subtotal.toFixed(2)}</span>
          </div>

          <div className="cart-actions">
            <button 
              className="btn btn-primary btn-full checkout-btn" 
              id="checkoutBtn"
              disabled={cart.length === 0}
              style={{
                opacity: cart.length === 0 ? 0.6 : 1,
                cursor: cart.length === 0 ? 'not-allowed' : 'pointer'
              }}
              onClick={onOpenCheckout}
            >
              Proceed to Checkout 🌿
            </button>
            {cart.length > 0 && (
              <button 
                className="btn-clear-cart" 
                id="clearCartBtn"
                onClick={onClearCart}
              >
                Clear Cart
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

