import mongoose from 'mongoose';
import Newsletter from '../models/Newsletter.js';

/**
 * @desc    Subscribe an email to the newsletter
 * @route   POST /api/newsletter
 * @access  Public
 */
export const subscribeNewsletter = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an email address.'
      });
    }

    // Validate email format
    const emailRegex = /^\S+@\S+\.\S+$/;
    const cleanEmail = email.trim().toLowerCase();

    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.'
      });
    }

    // If MongoDB is disconnected, fail gracefully and immediately without 10s freeze
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database is currently offline. Please ensure MONGO_URI is configured and MongoDB Atlas network access (0.0.0.0/0) is active.'
      });
    }

    // Check if email already exists
    const existing = await Newsletter.findOne({ email: cleanEmail });

    if (existing) {
      if (existing.status === 'active') {
        return res.status(409).json({
          success: false,
          message: '🌱 You are already subscribed to the EcoPot newsletter!'
        });
      } else {
        // Re-activate if was unsubscribed
        existing.status = 'active';
        existing.subscribedAt = new Date();
        await existing.save();

        return res.status(200).json({
          success: true,
          message: '🌱 Welcome back to the eco family! Check your inbox for 15% off.'
        });
      }
    }

    // Create new subscriber
    await Newsletter.create({ email: cleanEmail });

    res.status(201).json({
      success: true,
      message: '🌱 Welcome to the eco family! Check your inbox for 15% off.'
    });
  } catch (error) {
    // Handle MongoDB unique constraint race condition
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: '🌱 You are already subscribed to the EcoPot newsletter!'
      });
    }
    next(error);
  }
};
