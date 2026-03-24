# Backend API Documentation

## Overview

Layered Express.js backend serving e-commerce products API with structured logging, health checks, and error handling.

## Architecture

```
┌─ Controllers (HTTP Layer)
│  └─ ProductController
│
├─ Services (Business Logic)
│  └─ ProductService
│
├─ Data Access (DAO Pattern)
│  └─ ProductDAO
│
├─ Common (Cross-cutting)
│  ├─ constants.js
│  ├─ logger.js
│  └─ errorHandler.js
│
└─ Routes
   ├─ productRoutes.js
   └─ healthRoutes.js
```

## API Endpoints

### Products

#### GET /api/products
Retrieve all products.

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Wireless Headphones",
      "price": 79.99,
      "description": "High-quality wireless headphones with noise cancellation",
      "image": "https://via.placeholder.com/300x300?text=Wireless+Headphones",
      "stock": 45
    }
  ],
  "count": 6,
  "timestamp": "2024-03-24T10:30:00.000Z"
}
```

#### GET /api/products/:id
Retrieve a single product by ID.

**Parameters:**
- `id` (number): Product ID

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Wireless Headphones",
    "price": 79.99,
    "description": "High-quality wireless headphones with noise cancellation",
    "image": "https://via.placeholder.com/300x300?text=Wireless+Headphones",
    "stock": 45
  },
  "timestamp": "2024-03-24T10:30:00.000Z"
}
```

**Error (404):**
```json
{
  "error": {
    "code": "PRODUCT_NOT_FOUND",
    "message": "Product not found",
    "timestamp": "2024-03-24T10:30:00.000Z",
    "correlationId": "550e8400-e29b-41d4-a716-446655440000"
  }
}
```

#### POST /api/products/batch
Retrieve multiple products by IDs.

**Body:**
```json
{
  "productIds": [1, 2, 3]
}
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    { "id": 1, "name": "Wireless Headphones", ... },
    { "id": 2, "name": "USB-C Cable", ... }
  ],
  "count": 2,
  "timestamp": "2024-03-24T10:30:00.000Z"
}
```

### Health Checks

#### GET /health/startup
Indicates server has started.

**Response (200):**
```json
{
  "status": "UP",
  "check": "startup",
  "timestamp": "2024-03-24T10:30:00.000Z"
}
```

#### GET /health/readiness
Indicates server is ready to accept traffic.

**Response (200):**
```json
{
  "status": "UP",
  "check": "readiness",
  "timestamp": "2024-03-24T10:30:00.000Z"
}
```

#### GET /health/liveness
Indicates server is alive.

**Response (200):**
```json
{
  "status": "UP",
  "check": "liveness",
  "timestamp": "2024-03-24T10:30:00.000Z"
}
```

## Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `PRODUCT_NOT_FOUND` | 404 | Product with given ID not found |
| `INVALID_REQUEST` | 400 | Invalid request parameters |
| `INTERNAL_ERROR` | 500 | Unexpected server error |

## Request/Response Headers

**Request Headers:**
- `Content-Type: application/json`
- `X-Correlation-ID` (auto-generated if not provided)

**Response Headers:**
- `X-Correlation-ID` - Unique request identifier for tracing
- `Content-Type: application/json`

## Environment Variables

```env
NODE_ENV=development          # Environment (development/production)
PORT=5000                     # Server port
LOG_LEVEL=info               # Logging level (error, warn, info, debug)
CORS_ORIGIN=http://localhost:3000  # CORS allowed origin
```

## Logging

All requests are logged with structured output:

```json
{
  "level": "info",
  "message": "Incoming request",
  "timestamp": "2024-03-24 10:30:00",
  "service": "ecommerce-api",
  "correlationId": "550e8400-e29b-41d4-a716-446655440000",
  "method": "GET",
  "url": "/api/products",
  "ip": "127.0.0.1"
}
```

## Testing

Run tests with coverage:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## Development

Start development server with hot reload:
```bash
npm run dev
```

Start production server:
```bash
npm start
```

##Deployment Considerations

- Keep CORS_ORIGIN restricted in production
- Use environment-based configuration
- Enable HTTPS
- Implement rate limiting
- Add authentication for protected endpoints
- Enable request logging and monitoring
- Use reverse proxy (Nginx)
