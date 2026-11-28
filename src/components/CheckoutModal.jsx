import React, { useState } from 'react';
import { createOrder } from '../services/api';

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      // Build order payload matching backend orderController expectations
      const payload = {
        customer: {
          name: formData.name.trim(),
          email: formData.email.trim(),
          address: formData.address.trim(),
          city: formData.city.trim(),
          zip: formData.zip.trim()
        },
        paymentMethod: formData.payment,
        items: cart.map(item => ({
          productId: typeof item.id === 'string' && item.id.length === 24 ? item.id : undefined,
          title: item.title,
          price: item.price,
          qty: item.qty,
          img: item.img
        }))
      };

      const response = await createOrder(payload);
      const newOrderId = response.data?.orderId || response.orderId;

      if (!newOrderId) {
        throw new Error('Order confirmation details missing from server response.');
      }

      setConfirmedOrderId(newOrderId);
      setIsSuccess(true);
      onOrderSuccess(newOrderId);
    } catch (err) {
      console.error('Checkout error:', err);
      // Requirement: Do not show fake order success when the backend request fails
      setErrorMessage(err.message || 'Unable to place your order. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleModalClose = () => {
    setIsSuccess(false);
    setErrorMessage('');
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

            {errorMessage && (
              <div 
                className="checkout-error-banner"
                style={{
                  background: '#fef2f2',
                  border: '1px solid #fecaca',
                  color: '#b91c1c',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  fontSize: '0.88rem',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <span>⚠️</span>
                <span>{errorMessage}</span>
              </div>
            )}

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
                  disabled={isSubmitting}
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
                  disabled={isSubmitting}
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
                  disabled={isSubmitting}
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
                    disabled={isSubmitting}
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
                    disabled={isSubmitting}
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
                      disabled={isSubmitting}
                    />
                    <span>💳 Credit Card</span>
                  </label>
                  <label className="payment-radio">
                    <input 
                      type="radio" 
                      name="payment" 
                      checked={formData.payment === 'ecopay'} 
                      onChange={() => setFormData(p => ({ ...p, payment: 'ecopay' }))}
                      disabled={isSubmitting}
                    />
                    <span>🌿 Eco-Pay / Google Pay</span>
                  </label>
                </div>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary btn-full checkout-submit-btn"
                disabled={isSubmitting}
                style={isSubmitting ? { opacity: 0.75, cursor: 'not-allowed' } : {}}
              >
                {isSubmitting ? 'Placing Sustainable Order...' : 'Place Sustainable Order ✨'}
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
