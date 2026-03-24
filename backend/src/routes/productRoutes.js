const express = require('express');
const ProductController = require('../controllers/productController');

const router = express.Router();

/**
 * Product Routes
 */

// GET all products
router.get('/', ProductController.getAllProducts);

// GET product by ID
router.get('/:id', ProductController.getProductById);

// POST batch get products by IDs
router.post('/batch', ProductController.getProductsByIds);

module.exports = router;
