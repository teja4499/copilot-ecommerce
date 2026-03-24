const ProductDAO = require('../src/data/productDAO');

describe('ProductDAO', () => {
  describe('getAllProducts', () => {
    it('should return an array of products', () => {
      const products = ProductDAO.getAllProducts();
      expect(Array.isArray(products)).toBe(true);
      expect(products.length).toBeGreaterThan(0);
    });

    it('should return products with required fields', () => {
      const products = ProductDAO.getAllProducts();
      const product = products[0];

      expect(product).toHaveProperty('id');
      expect(product).toHaveProperty('name');
      expect(product).toHaveProperty('price');
      expect(product).toHaveProperty('description');
      expect(product).toHaveProperty('image');
      expect(product).toHaveProperty('stock');
    });
  });

  describe('getProductById', () => {
    it('should return a product when ID exists', () => {
      const product = ProductDAO.getProductById(1);
      expect(product).not.toBeNull();
      expect(product.id).toBe(1);
    });

    it('should return null when ID does not exist', () => {
      const product = ProductDAO.getProductById(9999);
      expect(product).toBeNull();
    });
  });

  describe('getProductsByIds', () => {
    it('should return multiple products for valid IDs', () => {
      const products = ProductDAO.getProductsByIds([1, 2, 3]);
      expect(Array.isArray(products)).toBe(true);
      expect(products.length).toBe(3);
    });

    it('should return only found products', () => {
      const products = ProductDAO.getProductsByIds([1, 9999]);
      expect(products.length).toBe(1);
      expect(products[0].id).toBe(1);
    });

    it('should return empty array for non-existent IDs', () => {
      const products = ProductDAO.getProductsByIds([9999, 8888]);
      expect(products.length).toBe(0);
    });
  });
});
