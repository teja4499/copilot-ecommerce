# E-Commerce Application

A simple React e-commerce app with a layered Express backend.

## Project Structure

```
copilot-ecommerce/
├── frontend/                 # React app (port 3000)
│   ├── public/
│   ├── src/
│   │   ├── api/             # API service layer
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── redux/           # Redux store & slices
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .env
│
└── backend/                 # Express server (port 5000)
    ├── src/
    │   ├── controllers/     # HTTP request handlers
    │   ├── services/        # Business logic
    │   ├── data/            # Data access layer (DAO)
    │   ├── routes/          # API routes
    │   ├── common/          # Constants, logger, error handler
    │   └── server.js        # Express entry point
    ├── tests/               # Unit tests
    ├── package.json
    └── .env
```

## Features

### Frontend
- ✅ Product listing with Tailwind CSS
- ✅ Shopping cart management with Redux
- ✅ Add/remove products from cart
- ✅ Quantity adjustment
- ✅ Order summary with tax calculation
- ✅ React Router for navigation
- ✅ Responsive design (mobile-first)
- ✅ API integration with Axios

### Backend
- ✅ Layered architecture (Controllers → Services → DAO)
- ✅ RESTful API endpoints
- ✅ Structured logging with Winston
- ✅ Error handling middleware
- ✅ Health check endpoints (/health/*)
- ✅ Correlation IDs for request tracing
- ✅ Mock product data (JSON)
- ✅ Unit tests for DAO and Service layers

## Tech Stack

### Frontend
- React 18
- Redux Toolkit
- React Router
- Tailwind CSS
- Axios

### Backend
- Node.js / Express
- Winston (logging)
- Jest (testing)
- dotenv (environment management)

## Getting Started

### Prerequisites
- Node.js 14+ and npm/yarn
- Ports 3000 and 5000 available

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend will start on `http://localhost:5000`

Available endpoints:
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products/batch` - Get multiple products by IDs
- `GET /health/startup` - Health check startup
- `GET /health/readiness` - Health check readiness
- `GET /health/liveness` - Health check liveness

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend will start on `http://localhost:3000`

### Run Tests

#### Backend Tests
```bash
cd backend
npm test
```

#### Frontend Tests (optional)
```bash
cd frontend
npm test
```

## API Endpoints

### Products API

**GET /api/products**
- Returns all products
- Response: `{ success: true, data: [...], count: 6, timestamp: "..." }`

**GET /api/products/:id**
- Returns single product by ID
- Response: `{ success: true, data: {...}, timestamp: "..." }`

**POST /api/products/batch**
- Returns multiple products by IDs
- Body: `{ productIds: [1, 2, 3] }`
- Response: `{ success: true, data: [...], count: 3, timestamp: "..." }`

### Health Checks

**GET /health/startup**
**GET /health/readiness**
**GET /health/liveness**
- Response: `{ status: "UP", check: "startup", timestamp: "..." }`

## Redux Store Structure

```javascript
{
  products: {
    items: [],              // Array of products
    loading: false,         // Loading state
    error: null,            // Error message
    selectedProduct: null   // Currently selected product
  },
  cart: {
    items: [                // Cart items
      {
        id: 1,
        name: "...",
        price: 79.99,
        image: "...",
        quantity: 2
      }
    ]
  }
}
```

## Layered Backend Architecture

```
Request → Controller → Service → DAO → Data (JSON)
                ↓
            Middleware
                ↓
        (Logger, Error Handler)
```

### Layer Responsibilities

1. **Controllers** (`src/controllers/`)
   - Handle HTTP requests/responses
   - Validate input from clients
   - Call services and return responses

2. **Services** (`src/services/`)
   - Business logic and validation
   - Data processing and calculations
   - Error handling with structured errors

3. **Data Access Layer** (`src/data/`)
   - Read from data store
   - Abstract data source details
   - Return domain objects

4. **Common** (`src/common/`)
   - Constants and configuration
   - Logger utility
   - Error handler middleware

5. **Routes** (`src/routes/`)
   - Define endpoints
   - Map to controllers

## Logging

All requests are logged with:
- Correlation ID (for tracing)
- Method and URL
- Response status code
- Duration
- Error messages with stack trace

Logs are written to:
- Console (formatted)
- `logs/error.log` (errors only)
- `logs/combined.log` (all logs)

## Future Enhancements

- [ ] User authentication and accounts
- [ ] Checkout and payment integration
- [ ] Order history and tracking
- [ ] Product search and filtering
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Admin panel for product management
- [ ] Database (PostgreSQL/MongoDB) instead of JSON
- [ ] Session persistence with localStorage
- [ ] Email notifications
- [ ] Advanced logging and monitoring

## Development Notes

- Backend runs on port 5000, frontend on port 3000
- CORS enabled for localhost:3000
- Mock product data in `backend/src/data/products.json`
- Environment variables in `.env` files
- Test configuration in `jest.config.js` files

## Troubleshooting

**Frontend can't connect to backend?**
- Check backend is running on port 5000
- Verify `REACT_APP_API_URL` in frontend `.env`
- Check CORS settings in backend server.js

**Port already in use?**
- Backend: `lsof -i :5000` to find process, `kill -9 <PID>`
- Frontend: `lsof -i :3000` to find process, `kill -9 <PID>`

**Tests failing?**
- Clear Jest cache: `npm test -- --clearCache`
- Ensure all dependencies installed: `npm install`

## License

MIT
