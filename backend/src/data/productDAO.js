const fs = require('fs');
const path = require('path');
const logger = require('../common/logger');

// Load products from JSON file
const productsPath = path.join(__dirname, 'products.json');

/**
 * Data Access Object for Products
 * Handles reading/writing product data from the data store
 */
class ProductDAO {
  /**
   * Get all products
   * @returns {Array} Array of all products
   */
  static getAllProducts() {
    try {
      const data = fs.readFileSync(productsPath, 'utf-8');
      const products = JSON.parse(data);
      logger.info('Retrieved all products', {
        count: products.length,
      });
      return products;
    } catch (error) {
      logger.error('Failed to read products from file', {
        error: error.message,
      });
      throw new Error('Unable to fetch products');
    }
  }

  /**
   * Get a single product by ID
   * @param {number} productId - The product ID
   * @returns {Object|null} Product object or null if not found
   */
  static getProductById(productId) {
    try {
      const products = this.getAllProducts();
      const product = products.find((p) => p.id === productId);

      if (product) {
        logger.info('Retrieved product by ID', { productId });
      } else {
        logger.warn('Product not found', { productId });
      }

      return product || null;
    } catch (error) {
      logger.error('Failed to get product by ID', {
        productId,
        error: error.message,
      });
      throw error;
    }
  }

  /**
   * Get multiple products by IDs
   * @param {Array<number>} productIds - Array of product IDs
   * @returns {Array} Array of products found
   */
  static getProductsByIds(productIds) {
    try {
      const products = this.getAllProducts();
      const foundProducts = products.filter((p) =>
        productIds.includes(p.id)
      );
      logger.info('Retrieved products by IDs', {
        requested: productIds.length,
        found: foundProducts.length,
      });
      return foundProducts;
    } catch (error) {
      logger.error('Failed to get products by IDs', {
        error: error.message,
      });
      throw error;
    }
  }
}

module.exports = ProductDAO;
