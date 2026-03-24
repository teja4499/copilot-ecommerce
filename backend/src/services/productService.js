const ProductDAO = require('../data/productDAO');
const logger = require('../common/logger');
const { ERROR_CODES, HTTP_STATUS } = require('../common/constants');

/**
 * Product Service
 * Handles business logic for product operations
 */
class ProductService {
  /**
   * Get all products
   * @returns {Promise<Array>} Array of all products
   */
  static async getAllProducts() {
    logger.info('ProductService: Fetching all products');
    try {
      const products = ProductDAO.getAllProducts();
      logger.info('ProductService: Successfully retrieved all products', {
        count: products.length,
      });
      return products;
    } catch (error) {
      logger.error('ProductService: Error fetching all products', {
        error: error.message,
      });
      throw this.createServiceError(
        'Failed to fetch products',
        ERROR_CODES.INTERNAL_ERROR,
        HTTP_STATUS.INTERNAL_SERVER_ERROR
      );
    }
  }

  /**
   * Get a single product by ID with validation
   * @param {number} productId - The product ID
   * @returns {Promise<Object>} Product object
   * @throws {Error} If product not found
   */
  static async getProductById(productId) {
    logger.info('ProductService: Fetching product by ID', { productId });

    // Validate input
    if (!this.isValidProductId(productId)) {
      logger.warn('ProductService: Invalid product ID', { productId });
      throw this.createServiceError(
        'Invalid product ID',
        ERROR_CODES.INVALID_REQUEST,
        HTTP_STATUS.BAD_REQUEST
      );
    }

    try {
      const product = ProductDAO.getProductById(productId);

      if (!product) {
        logger.warn('ProductService: Product not found', { productId });
        throw this.createServiceError(
          'Product not found',
          ERROR_CODES.PRODUCT_NOT_FOUND,
          HTTP_STATUS.NOT_FOUND
        );
      }

      logger.info('ProductService: Successfully retrieved product', {
        productId,
      });
      return product;
    } catch (error) {
      if (error.statusCode) {
        throw error; // Re-throw service errors
      }
      logger.error('ProductService: Error fetching product', {
        productId,
        error: error.message,
      });
      throw this.createServiceError(
        'Failed to fetch product',
        ERROR_CODES.INTERNAL_ERROR,
        HTTP_STATUS.INTERNAL_SERVER_ERROR
      );
    }
  }

  /**
   * Get products by IDs (for cart operations)
   * @param {Array<number>} productIds - Array of product IDs
   * @returns {Promise<Array>} Array of products found
   */
  static async getProductsByIds(productIds) {
    logger.info('ProductService: Fetching products by IDs', {
      count: productIds?.length || 0,
    });

    if (!Array.isArray(productIds) || productIds.length === 0) {
      logger.warn('ProductService: Invalid product IDs array', { productIds });
      throw this.createServiceError(
        'Invalid product IDs',
        ERROR_CODES.INVALID_REQUEST,
        HTTP_STATUS.BAD_REQUEST
      );
    }

    try {
      const products = ProductDAO.getProductsByIds(productIds);
      logger.info('ProductService: Successfully retrieved products', {
        requested: productIds.length,
        retrieved: products.length,
      });
      return products;
    } catch (error) {
      logger.error('ProductService: Error fetching products', {
        error: error.message,
      });
      throw this.createServiceError(
        'Failed to fetch products',
        ERROR_CODES.INTERNAL_ERROR,
        HTTP_STATUS.INTERNAL_SERVER_ERROR
      );
    }
  }

  /**
   * Validate product ID format
   * @param {any} productId - The product ID to validate
   * @returns {boolean} True if valid
   */
  static isValidProductId(productId) {
    return Number.isInteger(Number(productId)) && Number(productId) > 0;
  }

  /**
   * Create a structured service error
   * @param {string} message - Error message
   * @param {string} errorCode - Error code constant
   * @param {number} statusCode - HTTP status code
   * @returns {Error} Error object with metadata
   */
  static createServiceError(message, errorCode, statusCode) {
    const error = new Error(message);
    error.errorCode = errorCode;
    error.statusCode = statusCode;
    return error;
  }
}

module.exports = ProductService;
