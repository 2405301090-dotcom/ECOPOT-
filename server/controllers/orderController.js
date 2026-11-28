import mongoose from 'mongoose';
import Order from '../models/Order.js';
import Product from '../models/Product.js';

/**
 * Helper to generate a unique EcoPot order ID (e.g. ECO-58291)
 */
const generateOrderId = async () => {
  let unique = false;
  let orderId = '';

  while (!unique) {
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    orderId = `ECO-${randomNum}`;
    const existing = await Order.findOne({ orderId });
    if (!existing) {
      unique = true;
    }
  }

  return orderId;
};

/**
 * @desc    Place a new order
 * @route   POST /api/orders
 * @access  Public
 */
export const createOrder = async (req, res, next) => {
  try {
    const { customer, paymentMethod, items } = req.body;

    // Validate customer details
    if (!customer || !customer.name || !customer.email || !customer.address || !customer.city || !customer.zip) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all customer details: name, email, address, city, and zip.'
      });
    }

    // Validate email format
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(customer.email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid customer email address.'
      });
    }

    // Validate payment method
    const validPaymentMethods = ['card', 'ecopay'];
    const selectedPayment = paymentMethod || 'card';
    if (!validPaymentMethods.includes(selectedPayment)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payment method. Supported methods: card, ecopay.'
      });
    }

    // Validate items array
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Your order must contain at least one item.'
      });
    }

    // Verify products, stock, and calculate true total on the server
    const verifiedItems = [];
    let calculatedTotal = 0;

    for (const item of items) {
      const quantity = parseInt(item.qty || item.quantity, 10);
      if (isNaN(quantity) || quantity <= 0) {
        return res.status(400).json({
          success: false,
          message: `Invalid quantity for item: ${item.title || item.productId || 'unknown'}`
        });
      }

      // Find product in DB by ID or Title
      let product = null;
      if (item.productId && mongoose.Types.ObjectId.isValid(item.productId)) {
        product = await Product.findById(item.productId);
      } else if (item.title) {
        product = await Product.findOne({ title: item.title });
      }

      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product "${item.title || item.productId}" is not available in our catalog.`
        });
      }

      // Check stock
      if (product.stock < quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for "${product.title}". Available: ${product.stock}, requested: ${quantity}.`
        });
      }

      // Use the verified database price, never trusting client prices
      const itemPrice = product.price;
      const lineTotal = itemPrice * quantity;
      calculatedTotal += lineTotal;

      // Deduct stock
      product.stock -= quantity;
      await product.save();

      verifiedItems.push({
        productId: product._id,
        title: product.title,
        price: itemPrice,
        qty: quantity,
        img: product.img
      });
    }

    // Round total to 2 decimal places
    calculatedTotal = Math.round(calculatedTotal * 100) / 100;

    // Generate unique order ID
    const orderId = await generateOrderId();

    // Create and save new order
    const order = await Order.create({
      orderId,
      customer: {
        name: customer.name.trim(),
        email: customer.email.trim().toLowerCase(),
        address: customer.address.trim(),
        city: customer.city.trim(),
        zip: customer.zip.trim()
      },
      paymentMethod: selectedPayment,
      items: verifiedItems,
      totalAmount: calculatedTotal,
      orderStatus: 'processing'
    });

    res.status(201).json({
      success: true,
      message: `🎉 Order #${orderId} confirmed! Thank you!`,
      data: {
        orderId: order.orderId,
        customerName: order.customer.name,
        customerEmail: order.customer.email,
        itemsCount: order.items.reduce((sum, i) => sum + i.qty, 0),
        totalAmount: order.totalAmount,
        orderStatus: order.orderStatus,
        createdAt: order.createdAt
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get order details by orderId
 * @route   GET /api/orders/:orderId
 * @access  Public
 */
export const getOrderByOrderId = async (req, res, next) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOne({ orderId: orderId.toUpperCase() });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: `Order #${orderId} was not found.`
      });
    }

    res.status(200).json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
};
