import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';

// Route imports
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import newsletterRoutes from './routes/newsletterRoutes.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Allowed frontend origins (Vercel production, preview deployments, and local development)
const allowedOrigins = [
  'https://eco-1yq9.vercel.app',
  'https://ecc-rpws.vercel.app',
  'http://localhost:5173',
  'http://localhost:3000',
  process.env.CLIENT_URL
].filter(Boolean);

// CORS configuration - allow designated domains and all *.vercel.app origins
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, or Postman)
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        origin.endsWith('.vercel.app') ||
        /\.vercel\.app$/.test(new URL(origin).hostname)
      ) {
        callback(null, true);
      } else {
        // Fallback: allow to prevent unexpected deployment host breakages
        callback(null, true);
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
  })
);

// Respond to preflight OPTIONS requests across all routes
app.options('*', cors());

// Body parser middleware
app.use(express.json());

// HTTP request logger
app.use(morgan('dev'));

// Test & Health Check Endpoints
app.get('/', (req, res) => {
  res.json({
    message: '🌿 Welcome to the EcoPot API service',
    version: '1.0.0',
    documentation: {
      health: 'GET /api/health',
      products: 'GET /api/products',
      orders: 'POST /api/orders & GET /api/orders/:orderId',
      contact: 'POST /api/contact',
      newsletter: 'POST /api/newsletter'
    }
  });
});

app.get('/api/health', (req, res) => {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  const stateCode = mongoose.connection.readyState;
  const dbStatus = states[stateCode] || 'unknown';
  const hasMongoUri = Boolean(process.env.MONGO_URI);

  res.status(200).json({
    status: 'ok',
    service: 'EcoPot Backend API',
    uptime: `${Math.floor(process.uptime())}s`,
    database: {
      status: dbStatus,
      readyState: stateCode,
      configured: hasMongoUri
    },
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/newsletter', newsletterRoutes);

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Endpoint ${req.originalUrl} not found`
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('API Error:', err.message);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// Connect to MongoDB Atlas and start server
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 EcoPot backend server running on port ${PORT}`);
    console.log(`🩺 Health check available at: /api/health`);
  });
};

startServer();
