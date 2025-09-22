import axios from 'axios';

// Base URLs - Sử dụng proxy để tránh CORS
const BASE_URL = '/api/v1'; // Proxy qua Vite dev server
const PRODUCTS_BASE_URL = `${BASE_URL}/products`;
const CATEGORIES_BASE_URL = `${BASE_URL}/categories`;

// Configure axios defaults
axios.defaults.headers.common['Content-Type'] = 'application/json';
axios.defaults.headers.common['Accept'] = 'application/json';
axios.defaults.headers.common['Accept-Charset'] = 'utf-8';

// Add response interceptor to handle data properly
axios.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// Products API Functions
export const productsAPI = {
  // GET All Products
  getAllProducts: async () => {
    try {
      const response = await axios.get(PRODUCTS_BASE_URL);
      // Backend trả về array trực tiếp, không có wrapper
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  // GET Product by ID
  getProductById: async (id) => {
    try {
      const response = await axios.get(`${PRODUCTS_BASE_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      throw error;
    }
  },

  // POST New Product
  createProduct: async (productData) => {
    try {
      const response = await axios.post(PRODUCTS_BASE_URL, productData);
      return response.data;
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  },

  // PUT Update Product
  updateProduct: async (id, productData) => {
    try {
      const response = await axios.put(`${PRODUCTS_BASE_URL}/${id}`, productData);
      return response.data;
    } catch (error) {
      console.error(`Error updating product ${id}:`, error);
      throw error;
    }
  },

  // PATCH Toggle Status
  toggleProductStatus: async (id) => {
    try {
      const response = await axios.patch(`${PRODUCTS_BASE_URL}/${id}/toggle`);
      return response.data;
    } catch (error) {
      console.error(`Error toggling status for product ${id}:`, error);
      throw error;
    }
  }
};

// Categories API Functions
export const categoriesAPI = {
  // GET All Categories
  getAllCategories: async () => {
    try {
      const response = await axios.get(CATEGORIES_BASE_URL);
      return response.data;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  },

  // GET Category by ID
  getCategoryById: async (id) => {
    try {
      const response = await axios.get(`${CATEGORIES_BASE_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching category ${id}:`, error);
      throw error;
    }
  },

  // POST New Category
  createCategory: async (categoryData) => {
    try {
      const response = await axios.post(CATEGORIES_BASE_URL, categoryData);
      return response.data;
    } catch (error) {
      console.error('Error creating category:', error);
      throw error;
    }
  },

  // PUT Update Category
  updateCategory: async (id, categoryData) => {
    try {
      const response = await axios.put(`${CATEGORIES_BASE_URL}/${id}`, categoryData);
      return response.data;
    } catch (error) {
      console.error(`Error updating category ${id}:`, error);
      throw error;
    }
  },

  // DELETE Category
  deleteCategory: async (id) => {
    try {
      const response = await axios.delete(`${CATEGORIES_BASE_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting category ${id}:`, error);
      throw error;
    }
  },

  // PATCH Toggle Category Status
  toggleCategoryStatus: async (id) => {
    try {
      const response = await axios.patch(`${CATEGORIES_BASE_URL}/${id}/toggle`);
      return response.data;
    } catch (error) {
      console.error(`Error toggling status for category ${id}:`, error);
      throw error;
    }
  }
};