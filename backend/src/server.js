require('dotenv').config();
const express = require('express');
const cors = require('cors');
const uuid = require('uuid');
const logger = require('./common/logger');
const errorHandler = require('./common/errorHandler');
const { ROUTES } = require('./common/constants');

// Import routes
const productRoutes = require('./routes/productRoutes');
const healthRoutes = require('./routes/healthRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// ============================================================================
// MIDDLEWARE SETUP
// ============================================================================

// Correlation ID middleware - adds unique ID to each request for tracing
app.use((req, res, next) => {
  req.correlationId = uuid.v4();
  res.setHeader('X-Correlation-ID', req.correlationId);
  next();
});

// Request logging middleware
app.use((req, res, next) => {
  const start = Date.now();

  // Log request
  logger.info('Incoming request', {
    correlationId: req.correlationId,
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
  });

  // Log response
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info('Request completed', {
      correlationId: req.correlationId,
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
    });
  });

  next();
});

// CORS middleware
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true,
  })
);

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ============================================================================
// ROUTES SETUP
// ============================================================================

// Health check routes
app.use('/health', healthRoutes);

// Product API routes
app.use('/api/products', productRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'E-Commerce API',
    version: '1.0.0',
    status: 'running',
  });
});

// 404 handler
app.use((req, res) => {
  logger.warn('404 - Route not found', {
    correlationId: req.correlationId,
    method: req.method,
    url: req.originalUrl,
  });
  res.status(404).json({
    error: {
      code: 'NOT_FOUND',
      message: 'Route not found',
      correlationId: req.correlationId,
    },
  });
});

// ============================================================================
// ERROR HANDLING
// ============================================================================

// Global error handler (must be last middleware)
app.use(errorHandler);

// ============================================================================
// SERVER STARTUP
// ============================================================================

app.listen(PORT, () => {
  logger.info('Server started', {
    port: PORT,
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString(),
  });

  logger.info('Available endpoints', {
    health: ['/health/startup', '/health/readiness', '/health/liveness'],
    products: [
      'GET /api/products',
      'GET /api/products/:id',
      'POST /api/products/batch',
    ],
  });
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down gracefully');
  process.exit(0);
});

module.exports = app;
