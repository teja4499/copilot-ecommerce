const ProductService = require('../services/productService');
const logger = require('../common/logger');

/**
 * Product Controller
 * Handles HTTP requests/responses for product operations
 */
class ProductController {
  /**
   * GET /api/products
   * Retrieve all products
   */
  static async getAllProducts(req, res, next) {
    try {
      logger.info('ProductController: GET /api/products', {
        correlationId: req.correlationId,
      });

      const products = await ProductService.getAllProducts();

      res.status(200).json({
        success: true,
        data: products,
        count: products.length,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/products/:id
   * Retrieve a single product by ID
   */
  static async getProductById(req, res, next) {
    try {
      const { id } = req.params;

      logger.info('ProductController: GET /api/products/:id', {
        productId: id,
        correlationId: req.correlationId,
      });

      const product = await ProductService.getProductById(parseInt(id, 10));

      res.status(200).json({
        success: true,
        data: product,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/products/batch
   * Retrieve multiple products by IDs (for cart operations)
   */
  static async getProductsByIds(req, res, next) {
    try {
      const { productIds } = req.body;

      logger.info('ProductController: POST /api/products/batch', {
        count: productIds?.length || 0,
        correlationId: req.correlationId,
      });

      const products = await ProductService.getProductsByIds(productIds);

      res.status(200).json({
        success: true,
        data: products,
        count: products.length,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ProductController;
