const ProductService = require('../src/services/productService');
const { ERROR_CODES, HTTP_STATUS } = require('../src/common/constants');

describe('ProductService', () => {
  describe('getAllProducts', () => {
    it('should return all products', async () => {
      const products = await ProductService.getAllProducts();
      expect(Array.isArray(products)).toBe(true);
      expect(products.length).toBeGreaterThan(0);
    });
  });

  describe('getProductById', () => {
    it('should return a product for valid ID', async () => {
      const product = await ProductService.getProductById(1);
      expect(product).toBeDefined();
      expect(product.id).toBe(1);
    });

    it('should throw error for non-existent product', async () => {
      await expect(ProductService.getProductById(9999)).rejects.toThrow();
    });

    it('should throw error for invalid product ID', async () => {
      await expect(ProductService.getProductById('invalid')).rejects.toThrow();
    });
  });

  describe('isValidProductId', () => {
    it('should return true for valid positive integer', () => {
      expect(ProductService.isValidProductId(1)).toBe(true);
      expect(ProductService.isValidProductId('5')).toBe(true);
    });

    it('should return false for invalid IDs', () => {
      expect(ProductService.isValidProductId(0)).toBe(false);
      expect(ProductService.isValidProductId(-1)).toBe(false);
      expect(ProductService.isValidProductId('invalid')).toBe(false);
      expect(ProductService.isValidProductId(null)).toBe(false);
    });
  });

  describe('getProductsByIds', () => {
    it('should return products for valid IDs array', async () => {
      const products = await ProductService.getProductsByIds([1, 2]);
      expect(Array.isArray(products)).toBe(true);
      expect(products.length).toBe(2);
    });

    it('should throw error for empty array', async () => {
      await expect(ProductService.getProductsByIds([])).rejects.toThrow();
    });

    it('should throw error for non-array input', async () => {
      await expect(ProductService.getProductsByIds('123')).rejects.toThrow();
    });
  });
});
