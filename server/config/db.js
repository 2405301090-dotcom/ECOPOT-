import mongoose from 'mongoose';

let connectionAttempts = 0;
let lastAttemptTime = null;
let lastConnectionError = null;
let isConnecting = false;

/**
 * Safely mask MongoDB connection string for logs and health checks.
 * Replaces the password portion with '****' so credentials are never exposed.
 */
export const maskMongoUri = (uri) => {
  if (!uri) return null;
  try {
    return uri.trim().replace(/\/\/(.*?):(.*?)@/, '//$1:****@');
  } catch {
    return 'masked_uri';
  }
};

/**
 * Validate MongoDB connection string format and check for common user errors.
 */
export const validateMongoUriFormat = (uri) => {
  if (!uri) return { valid: false, error: 'MONGO_URI is empty or undefined' };
  const cleaned = uri.trim().replace(/^["']|["']$/g, '');
  if (!cleaned.startsWith('mongodb://') && !cleaned.startsWith('mongodb+srv://')) {
    return { valid: false, error: 'URI must begin with mongodb:// or mongodb+srv://' };
  }
  if (cleaned.includes('<username>') || cleaned.includes('<password>')) {
    return { valid: false, error: 'URI still contains <username> or <password> template placeholders' };
  }
  if (!cleaned.includes('@')) {
    return { valid: false, error: 'URI is missing the @ symbol separating credentials and host' };
  }
  return { valid: true, error: null };
};

/**
 * Sanitize error message to ensure no connection strings with passwords leak out.
 */
export const sanitizeError = (err) => {
  if (!err) return null;
  const msg = err.message || String(err);
  return msg.replace(/\/\/(.*?):(.*?)@/g, '//$1:****@');
};

/**
 * Connect to MongoDB Atlas using connection string from environment variables.
 */
export const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return true; // Already connected
  }

  if (isConnecting) {
    return false; // Connection attempt already in flight
  }

  let mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    const errMsg = 'MONGO_URI is not configured in environment variables.';
    console.warn(`⚠️  ${errMsg}`);
    lastConnectionError = new Error(errMsg);
    return false;
  }

  // Sanitize: strip surrounding quotes and leading/trailing whitespace
  mongoUri = mongoUri.trim().replace(/^["']|["']$/g, '');

  // Validate structure
  const formatCheck = validateMongoUriFormat(mongoUri);
  if (!formatCheck.valid) {
    console.error(`❌ MONGO_URI validation failed: ${formatCheck.error}`);
    lastConnectionError = new Error(formatCheck.error);
    return false;
  }

  isConnecting = true;
  connectionAttempts++;
  lastAttemptTime = new Date().toISOString();

  try {
    console.log(`🔌 Attempting MongoDB connection (attempt #${connectionAttempts})... Host: ${maskMongoUri(mongoUri)}`);

    // Standard 30s selection timeout for free Atlas M0 clusters
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 30000,
      connectTimeoutMS: 30000,
      socketTimeoutMS: 45000,
      autoIndex: true
    });

    console.log(`🌿 MongoDB Connected successfully: ${conn.connection.host}/${conn.connection.name}`);
    lastConnectionError = null;
    isConnecting = false;
    return true;
  } catch (error) {
    isConnecting = false;
    lastConnectionError = error;
    console.error(`❌ MongoDB Connection Error: ${sanitizeError(error)}`);
    return false;
  }
};

// Mongoose connection event listeners
mongoose.connection.on('connected', () => {
  console.log('🌿 Mongoose connection established.');
  lastConnectionError = null;
});

mongoose.connection.on('error', (err) => {
  console.error(`❌ Mongoose connection event error: ${sanitizeError(err)}`);
  lastConnectionError = err;
});

mongoose.connection.on('disconnected', () => {
  console.warn('⚠️ Mongoose disconnected from MongoDB.');
});

// Periodic background retry: retries every 15 seconds if disconnected and MONGO_URI is set
setInterval(() => {
  if (mongoose.connection.readyState === 0 && !isConnecting && process.env.MONGO_URI) {
    connectDB().catch(err => {
      console.warn(`⚠️ Background retry notice: ${sanitizeError(err)}`);
    });
  }
}, 15000);

/**
 * Return a safe, detailed database connection diagnostic report.
 * Absolutely no passwords or sensitive secrets are included.
 */
export const getDatabaseStatus = () => {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  const stateCode = mongoose.connection.readyState;
  const statusStr = states[stateCode] || 'unknown';

  const rawUri = process.env.MONGO_URI ? process.env.MONGO_URI.trim().replace(/^["']|["']$/g, '') : null;
  const validation = validateMongoUriFormat(rawUri);

  return {
    status: statusStr,
    readyState: stateCode,
    configured: Boolean(rawUri),
    uriFormatValid: validation.valid,
    uriFormatError: validation.error,
    maskedUri: rawUri ? maskMongoUri(rawUri) : null,
    host: mongoose.connection.host || null,
    databaseName: mongoose.connection.name || null,
    attempts: connectionAttempts,
    lastAttemptTime,
    lastError: lastConnectionError ? sanitizeError(lastConnectionError) : null
  };
};
