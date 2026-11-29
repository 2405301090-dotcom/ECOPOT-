import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
import { PRODUCTS } from '../../src/data/products.js';

// Resolve directory path and load environment variables from server/.env
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const seedProducts = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    console.error('❌ Error: MONGO_URI is not set in server/.env.');
    console.log('👉 Please set your MongoDB Atlas connection string in server/.env before seeding.');
    process.exit(1);
  }

  try {
    console.log('🔌 Connecting to MongoDB Atlas...');
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB Atlas.');

    console.log(`📦 Found ${PRODUCTS.length} original products in src/data/products.js.`);
    console.log('🌱 Seeding products into MongoDB...');

    let insertedCount = 0;
    let updatedCount = 0;

    for (const item of PRODUCTS) {
      // Map original frontend data directly without altering any fields
      const productPayload = {
        title: item.title,
        category: item.category,
        price: item.price,
        img: item.img,
        emoji: item.emoji || '🪴',
        badge: item.badge || null,
        desc: item.desc,
        stock: 50 // Standard initial inventory
      };

      // Upsert: updates existing product by title or inserts if not present (idempotent)
      const existing = await Product.findOne({ title: item.title });

      if (existing) {
        await Product.updateOne({ title: item.title }, productPayload, { runValidators: true });
        updatedCount++;
        console.log(`  ↻ Updated: ${item.title} ($${item.price.toFixed(2)})`);
      } else {
        await Product.create(productPayload);
        insertedCount++;
        console.log(`  + Inserted: ${item.title} ($${item.price.toFixed(2)})`);
      }
    }

    console.log('\n----------------------------------------');
    console.log('🎉 Seeding completed successfully!');
    console.log(`   Total products processed: ${PRODUCTS.length}`);
    console.log(`   New products inserted:   ${insertedCount}`);
    console.log(`   Existing updated:        ${updatedCount}`);
    console.log('----------------------------------------\n');

    await mongoose.connection.close();
    console.log('🔒 Database connection closed.');
    process.exit(0);
  } catch (error) {
    console.error(`❌ Seeding failed: ${error.message}`);
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
    process.exit(1);
  }
};

seedProducts();
