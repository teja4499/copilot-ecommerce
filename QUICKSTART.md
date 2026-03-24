# Getting Started - Quick Setup Guide

## Project Overview

You now have a complete **React E-Commerce App** with a **Layered Express Backend**.

### What's Included

✅ **Frontend (React)**
- Product listing with images and descriptions
- Shopping cart with add/remove/update quantity
- Order summary with tax calculation
- Responsive Tailwind CSS design
- Redux state management
- React Router navigation

✅ **Backend (Express)**
- Layered architecture (Controllers → Services → DAO)
- 6 mock products with stock management
- RESTful API endpoints
- Structured logging with Winston
- Health check endpoints
- Error handling middleware
- 16 unit tests (all passing)

✅ **Tech Stack**
- Frontend: React 18, Redux Toolkit, Tailwind CSS, Axios
- Backend: Express.js, Winston, Jest, Node.js

## Quick Start (5 minutes)

### 1. Start Backend Server

```bash
cd backend
npm run dev
```

**Expected output:**
```
[info]: Server started
  port: 5000
  environment: development
```

✅ Backend running on `http://localhost:5000`

Health checks available:
- `http://localhost:5000/health/startup`
- `http://localhost:5000/health/readiness`
- `http://localhost:5000/health/liveness`

### 2. Start Frontend (in new terminal)

```bash
cd frontend
npm start
```

**Expected:**
- Opens browser at `http://localhost:3000`
- Shows product listing with 6 products
- Cart icon in header shows item count

### 3. Test the App

1. Click "Add to Cart" on a product
2. Cart badge updates with count
3. Click "Cart" in header → see cart details
4. Adjust quantities, remove items
5. See order summary with subtotal, tax, total

## File Structure

```
copilot-ecommerce/
├── backend/
│   ├── src/
│   │   ├── controllers/     ← HTTP handlers
│   │   ├── services/        ← Business logic ⭐
│   │   ├── data/            ← DAO pattern ⭐
│   │   ├── routes/          ← API endpoints
│   │   ├── common/          ← Utilities
│   │   └── server.js        ← Express entry point
│   ├── tests/               ← 16 passing tests ✅
│   ├── src/data/products.json ← Mock data
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/      ← React components
    │   ├── pages/           ← Pages (Home, Cart)
    │   ├── redux/           ← Store + slices
    │   ├── api/             ← API service
    │   ├── App.js           ← Main component
    │   └── index.js         ← Entry point
    ├── public/
    └── package.json
```

## Layered Architecture Explained

### Backend Layers

```
Request
   ↓
┌─────────────────────────────────┐
│ Controllers (HTTP)              │ ← Handles requests/responses
│ productController.js            │
└─────────────────────────────────┘
   ↓
┌─────────────────────────────────┐
│ Services (Business Logic)       │ ← Validates, transforms data
│ productService.js               │
└─────────────────────────────────┘
   ↓
┌─────────────────────────────────┐
│ Data Access (DAO)               │ ← Reads from data store
│ productDAO.js                   │
└─────────────────────────────────┘
   ↓
┌─────────────────────────────────┐
│ Data Store                      │ ← products.json
└─────────────────────────────────┘
```

### Benefits

- **Testable**: Each layer can be tested independently ✅ 16 tests passing
- **Maintainable**: Clear separation of concerns
- **Scalable**: Easy to swap implementations (JSON → Database)
- **Documented**: Structured logging with correlation IDs

## API Endpoints

### Products

```
GET  /api/products              → Get all products
GET  /api/products/:id          → Get single product
POST /api/products/batch        → Get multiple products
```

### Health Checks

```
GET  /health/startup            → Server started
GET  /health/readiness          → Ready for traffic
GET  /health/liveness           → Server is alive
```

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Wireless Headphones",
      "price": 79.99,
      "description": "...",
      "image": "...",
      "stock": 45
    }
  ],
  "count": 6,
  "timestamp": "2024-03-24T10:30:00.000Z"
}
```

## Redux Store Structure

```javascript
{
  products: {
    items: [],          // All products from API
    loading: false,     // Loading state
    error: null,        // Error message
  },
  cart: {
    items: [
      { id, name, price, image, quantity }
    ]
  }
}
```

## Testing

### Run Backend Tests

```bash
cd backend
npm test
```

**Result:** 16 tests passing, 54% code coverage ✅

### Run Frontend Tests (optional)

```bash
cd frontend
npm test
```

## Logging

All requests logged to:
- **Console** (formatted output)
- **logs/error.log** (errors only)
- **logs/combined.log** (all logs)

Each request includes:
- Correlation ID (for tracing)
- Method and URL
- Response status
- Duration
- Error details (if any)

## Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=5000
LOG_LEVEL=info
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
```

## Troubleshooting

**Frontend shows "Error loading products"?**
- Ensure backend is running: `npm run dev` in backend folder
- Check CORS is enabled (should be)
- Try refreshing page

**Port already in use?**
- macOS: `lsof -i :5000` or `lsof -i :3000`
- Find process ID and run: `kill -9 <PID>`

**Tests failing?**
- Clear npm cache: `npm cache clean --force`
- Reinstall: `rm -rf node_modules && npm install`

## Next Steps

### To Add Features

1. **Database**: Replace `productDAO.js` with MongoDB/PostgreSQL
2. **Authentication**: Add user login/registration
3. **Checkout**: Create payment processing flow
4. **Search**: Add product filtering and search
5. **Reviews**: Add product ratings/reviews
6. **Admin Panel**: Manage products and orders

### To Deploy

- **Frontend**: Deploy to Vercel, Netlify, or AWS S3
- **Backend**: Deploy to Render, Railway, Heroku, or AWS Lambda

### To Scale

- Add Redis caching
- Implement database transactions
- Add message queues for async processing
- Set up CI/CD with GitHub Actions
- Add API rate limiting
- Implement comprehensive monitoring

## Key Files to Know

| File | Purpose |
|------|---------|
| `backend/src/server.js` | Express setup, middleware, routes |
| `backend/src/services/productService.js` | Business logic ⭐ |
| `backend/src/data/productDAO.js` | Data access pattern ⭐ |
| `backend/src/common/constants.js` | Config and strings |
| `backend/src/common/logger.js` | Structured logging |
| `frontend/src/redux/store.js` | Redux configuration |
| `frontend/src/redux/cartSlice.js` | Cart state management |
| `frontend/src/components/ProductList.js` | Fetch & display products |
| `frontend/src/api/productService.js` | API communication |

## Documentation

- **Backend API**: See `backend/API.md`
- **Architecture**: See main `README.md`
- **Inline comments**: In source code for detailed explanations

## Support

For issues or questions:
1. Check the README.md for detailed info
2. Read backend/API.md for API details
3. Review test files for usage examples
4. Check comments in source files

---

**Enjoy your e-commerce app!** 🚀🛒
