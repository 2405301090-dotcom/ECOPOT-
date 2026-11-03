import React, { useState } from 'react';

export default function CheckoutModal({
  isOpen,
  onClose,
  cart,
  onOrderSuccess
}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    payment: 'card'
  });
  const [isSuccess, setIsSuccess] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState('');

  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const newOrderId = `ECO-${Math.floor(10000 + Math.random() * 90000)}`;
    setConfirmedOrderId(newOrderId);
    setIsSuccess(true);
    onOrderSuccess(newOrderId);
  };

  const handleModalClose = () => {
    setIsSuccess(false);
    onClose();
  };

  const handleContinueBrowsing = () => {
    handleModalClose();
    const productsEl = document.getElementById('products');
    if (productsEl) productsEl.scrollIntoView({ behavior: 'smooth' });
  };

  if (!isOpen) return null;

  return (
    <div className={`checkout-modal-backdrop ${isOpen ? 'open' : ''}`} id="checkoutModal">
      <div className="checkout-modal-card">
        <button 
          className="checkout-close-btn" 
          id="closeCheckoutBtn" 
          aria-label="Close Checkout"
          onClick={handleModalClose}
        >
          &times;
        </button>

        {!isSuccess ? (
          <div id="checkoutFormContent">
            <div className="checkout-header">
              <span className="checkout-icon">🌱</span>
              <h3>Sustainable Checkout</h3>
              <p>Zero plastic packaging • Carbon-neutral delivery</p>
            </div>

            <div className="checkout-order-preview">
              <span>Items in Order: <strong>{totalCount}</strong></span>
              <span>Order Total: <strong>${subtotal.toFixed(2)}</strong></span>
            </div>

            <form className="checkout-form" id="checkoutForm" onSubmit={handlePlaceOrder}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  placeholder="Emma Green" 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email for Order Updates</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="emma@example.com" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">Shipping Address</label>
                <input 
                  type="text" 
                  id="address" 
                  placeholder="123 Evergreen Terrace, Suite 4" 
                  value={formData.address}
                  onChange={handleChange}
                  required 
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="city">City</label>
                  <input 
                    type="text" 
                    id="city" 
                    placeholder="Portland" 
                    value={formData.city}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="zip">ZIP / Postal Code</label>
                  <input 
                    type="text" 
                    id="zip" 
                    placeholder="97201" 
                    value={formData.zip}
                    onChange={handleChange}
                    required 
                  />
                </div>
              </div>

              <div className="checkout-payment-box">
                <div className="payment-title">Payment Method (Demo Mode)</div>
                <div className="payment-options">
                  <label className="payment-radio">
                    <input 
                      type="radio" 
                      name="payment" 
                      checked={formData.payment === 'card'} 
                      onChange={() => setFormData(p => ({ ...p, payment: 'card' }))}
                    />
                    <span>💳 Credit Card</span>
                  </label>
                  <label className="payment-radio">
                    <input 
                      type="radio" 
                      name="payment" 
                      checked={formData.payment === 'ecopay'} 
                      onChange={() => setFormData(p => ({ ...p, payment: 'ecopay' }))}
                    />
                    <span>🌿 Eco-Pay / Google Pay</span>
                  </label>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-full checkout-submit-btn">
                Place Sustainable Order ✨
              </button>
            </form>
          </div>
        ) : (
          <div className="checkout-success" id="checkoutSuccess" style={{ display: 'block' }}>
            <div className="success-icon">🎉</div>
            <h3>Thank You For Planting Green!</h3>
            <p className="order-id">Order <span>#{confirmedOrderId}</span> has been placed.</p>
            <p className="success-desc">
              We are preparing your biodegradable pots with zero plastic. 
              A confirmation and tracking link have been sent to your email.
            </p>
            <div className="tree-planted-card">
              <span className="tree-icon">🌳</span>
              <div>
                <strong>1 Tree Planted!</strong>
                <p>Your order just planted a mangrove seedling in Madagascar.</p>
              </div>
            </div>
            <button 
              className="btn btn-primary btn-full" 
              id="continueShoppingBtn"
              onClick={handleContinueBrowsing}
            >
              Continue Browsing
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

