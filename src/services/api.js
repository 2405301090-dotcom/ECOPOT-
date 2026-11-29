/**
 * EcoPot Frontend API Service
 * Communicates with the Express & MongoDB backend.
 */

// Use VITE_API_URL from environment variables or default to deployed Render backend
const API_BASE_URL = (import.meta.env.VITE_API_URL || 'https://eco-1-zswq.onrender.com').replace(/\/$/, '');

/**
 * Generic helper for HTTP requests with error parsing
 */
async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  const config = {
    ...options,
    headers
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const errorMessage = data?.message || `Request failed with status ${response.status}`;
      const error = new Error(errorMessage);
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data;
  } catch (error) {
    // If it's a network error (e.g. backend not running)
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error(`Unable to connect to EcoPot backend at ${API_BASE_URL}. Please ensure the server is running.`);
    }
    throw error;
  }
}

/**
 * Fetch all products with optional category filtering
 * @param {string} category - Category filter (e.g. 'indoor', 'outdoor', 'all')
 */
export async function getProducts(category) {
  const query = category && category.toLowerCase() !== 'all' ? `?category=${encodeURIComponent(category.toLowerCase())}` : '';
  return request(`/api/products${query}`, { method: 'GET' });
}

/**
 * Fetch a single product by MongoDB ID
 * @param {string} id - Product ID
 */
export async function getProductById(id) {
  return request(`/api/products/${id}`, { method: 'GET' });
}

/**
 * Submit an order from the checkout modal
 * @param {Object} orderData - { customer: { name, email, address, city, zip }, paymentMethod, items }
 */
export async function createOrder(orderData) {
  return request('/api/orders', {
    method: 'POST',
    body: JSON.stringify(orderData)
  });
}

/**
 * Retrieve order details by unique orderId
 * @param {string} orderId - e.g. 'ECO-58192'
 */
export async function getOrderByOrderId(orderId) {
  return request(`/api/orders/${orderId}`, { method: 'GET' });
}

/**
 * Submit a contact inquiry
 * @param {Object} contactData - { name, email, subject, message }
 */
export async function submitContact(contactData) {
  return request('/api/contact', {
    method: 'POST',
    body: JSON.stringify(contactData)
  });
}

/**
 * Subscribe an email to the newsletter
 * @param {string} email - Subscriber email
 */
export async function subscribeNewsletter(email) {
  return request('/api/newsletter', {
    method: 'POST',
    body: JSON.stringify({ email })
  });
}

/**
 * Check backend health status
 */
export async function checkBackendHealth() {
  return request('/api/health', { method: 'GET' });
}

export { API_BASE_URL };
