import mongoose from 'mongoose';
import Product from '../models/Product.js';
import { PRODUCTS } from '../data/products.js';

/**
 * @desc    Fetch all products with optional category filtering
 * @route   GET /api/products
 * @access  Public
 */
export const getProducts = async (req, res, next) => {
  try {
    const { category } = req.query;

    const filter = {};
    if (category && category.toLowerCase() !== 'all') {
      filter.category = category.toLowerCase();
    }

    // If MongoDB is connected (readyState === 1)
    if (mongoose.connection.readyState === 1) {
      let products = await Product.find(filter).sort({ createdAt: -1 });

      // If database has 0 products, auto-seed default products
      if (products.length === 0 && (!category || category.toLowerCase() === 'all')) {
        try {
          const count = await Product.countDocuments();
          if (count === 0) {
            console.log('🌱 Database is empty. Auto-seeding 6 default products...');
            await Product.insertMany(
              PRODUCTS.map(p => ({
                title: p.title,
                category: p.category,
                price: p.price,
                img: p.img,
                emoji: p.emoji || '🪴',
                badge: p.badge || null,
                desc: p.desc,
                stock: 50
              }))
            );
            products = await Product.find(filter).sort({ createdAt: -1 });
          }
        } catch (seedErr) {
          console.warn('⚠️ Auto-seed notice:', seedErr.message);
        }
      }

      return res.status(200).json({
        success: true,
        count: products.length,
        data: products
      });
    }

    // If MongoDB is not connected yet, serve fallback products immediately without 10s timeout
    console.warn('⚠️ MongoDB is disconnected. Serving static product catalog.');
    const filtered = (!category || category.toLowerCase() === 'all')
      ? PRODUCTS
      : PRODUCTS.filter(p => p.category === category.toLowerCase());

    return res.status(200).json({
      success: true,
      count: filtered.length,
      fallback: true,
      data: filtered.map(p => ({
        ...p,
        _id: `eco_local_${p.id}`
      }))
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Fetch a single product by ID
 * @route   GET /api/products/:id
 * @access  Public
 */
export const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(id)) {
      const product = await Product.findById(id);
      if (product) {
        return res.status(200).json({
          success: true,
          data: product
        });
      }
    }

    // Match by ID or local ID in default catalog
    const local = PRODUCTS.find(p => String(p.id) === String(id) || `eco_local_${p.id}` === String(id));
    if (local) {
      return res.status(200).json({
        success: true,
        data: {
          ...local,
          _id: `eco_local_${local.id}`
        }
      });
    }

    return res.status(404).json({
      success: false,
      message: `Product with ID ${id} not found`
    });
  } catch (error) {
    next(error);
  }
};
