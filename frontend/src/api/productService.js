import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    console.log(`[API] ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    console.log(`[API] Response: ${response.status} from ${response.config.url}`);
    return response.data;
  },
  (error) => {
    if (error.response) {
      console.error(
        `[API] Error: ${error.response.status} - ${error.response.data?.error?.message}`
      );
    } else if (error.request) {
      console.error('[API] No response received:', error.request);
    } else {
      console.error('[API] Error:', error.message);
    }
    return Promise.reject(error);
  }
);

const productService = {
  /**
   * Get all products
   * @returns {Promise<Array>} Array of products
   */
  getAllProducts: async () => {
    try {
      const response = await apiClient.get('/api/products');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error?.message || 'Failed to fetch products');
    }
  },

  /**
   * Get a single product by ID
   * @param {number} id - Product ID
   * @returns {Promise<Object>} Product object
   */
  getProductById: async (id) => {
    try {
      const response = await apiClient.get(`/api/products/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error?.message || `Failed to fetch product ${id}`);
    }
  },

  /**
   * Get multiple products by IDs
   * @param {Array<number>} productIds - Array of product IDs
   * @returns {Promise<Array>} Array of products
   */
  getProductsByIds: async (productIds) => {
    try {
      const response = await apiClient.post('/api/products/batch', {
        productIds,
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error?.message || 'Failed to fetch products');
    }
  },

  /**
   * Health check
   * @returns {Promise<Object>} Health status
   */
  healthCheck: async () => {
    try {
      const response = await apiClient.get('/health/readiness');
      return response;
    } catch (error) {
      throw new Error('Backend is not available');
    }
  },
};

export default productService;
