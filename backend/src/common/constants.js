// API Routes
const ROUTES = {
  HEALTH: '/health',
  PRODUCTS: '/api/products',
};

// HTTP Status Codes
const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};

// Error Codes
const ERROR_CODES = {
  PRODUCT_NOT_FOUND: 'PRODUCT_NOT_FOUND',
  INVALID_REQUEST: 'INVALID_REQUEST',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
};

// Product Keys
const PRODUCT_KEYS = {
  ID: 'id',
  NAME: 'name',
  PRICE: 'price',
  DESCRIPTION: 'description',
  IMAGE: 'image',
  STOCK: 'stock',
};

// Health Check States
const HEALTH_STATES = {
  STARTUP: 'startup',
  READINESS: 'readiness',
  LIVENESS: 'liveness',
};

module.exports = {
  ROUTES,
  HTTP_STATUS,
  ERROR_CODES,
  PRODUCT_KEYS,
  HEALTH_STATES,
};
