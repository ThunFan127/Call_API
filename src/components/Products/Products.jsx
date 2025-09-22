import React, { useState, useEffect } from 'react';
import { productsAPI, categoriesAPI } from '../../services/api';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    stock: '',
    categoryId: ''
  });

  // Load products and categories on component mount
  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const data = await productsAPI.getAllProducts();
      setProducts(data);
      setError('');
    } catch (err) {
      setError('Không thể tải danh sách sản phẩm: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const data = await categoriesAPI.getAllCategories();
      setCategories(data);
    } catch (err) {
      console.error('Không thể tải danh sách danh mục:', err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        categoryId: parseInt(formData.categoryId)
      };

      if (editingProduct) {
        await productsAPI.updateProduct(editingProduct.id, productData);
      } else {
        await productsAPI.createProduct(productData);
      }

      fetchProducts();
      resetForm();
      setError('');
    } catch (err) {
      setError('Lỗi khi lưu sản phẩm: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      stock: product.stock.toString(),
      categoryId: product.categoryId.toString()
    });
    setIsFormOpen(true);
  };

  const handleToggleStatus = async (productId) => {
    setLoading(true);
    try {
      await productsAPI.toggleProductStatus(productId);
      fetchProducts();
      setError('');
    } catch (err) {
      setError('Lỗi khi thay đổi trạng thái: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      stock: '',
      categoryId: ''
    });
    setEditingProduct(null);
    setIsFormOpen(false);
  };

  return (
    <div className="products-container">
      <div className="header">
        <h2 className="title">Quản lý sản phẩm</h2>
        <button 
          className="btn-add"
          onClick={() => setIsFormOpen(true)}
          disabled={loading}
        >
          Thêm sản phẩm
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {/* Add/Edit Form Modal */}
      {isFormOpen && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && resetForm()}>
          <div className="modal-content">
            <div className="modal-header">
              <h3>{editingProduct ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới'}</h3>
              <button className="close-btn" onClick={resetForm}>&times;</button>
            </div>
            <form onSubmit={handleSubmit} className="form">
              <div className="form-group">
                <label>Tên sản phẩm:</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Nhập tên sản phẩm..."
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Giá:</label>
                  <input
                    type="number"
                    step="0.01"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="0.00"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Số lượng:</label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleInputChange}
                    placeholder="0"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Danh mục:</label>
                <select
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Chọn danh mục</option>
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-submit" disabled={loading}>
                  {loading ? 'Đang lưu...' : (editingProduct ? 'Cập nhật' : 'Thêm mới')}
                </button>
                <button type="button" className="btn-cancel" onClick={resetForm}>
                  Hủy
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Products Table */}
      <div className="table-container">
        {loading && <div className="loading">Đang tải...</div>}
        <table className="data-table">
          <thead>
            <tr>
              <th>STT</th>
              <th>Tên sản phẩm</th>
              <th>Danh mục</th>
              <th>Giá</th>
              <th>Kho</th>
              <th>Trạng thái</th>
              <th>Chức năng</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="7" className="no-data">
                  Chưa có sản phẩm nào
                </td>
              </tr>
            ) : (
              products.map((product, index) => (
                <tr key={product.id}>
                  <td>{index + 1}</td>
                  <td className="product-name">{product.name}</td>
                  <td>{product.categoryName || 'Chưa có danh mục'}</td>
                  <td className="price">${product.price}</td>
                  <td className="stock">{product.stock}</td>
                  <td>
                    <span className={`status ${product.status ? 'active' : 'inactive'}`}>
                      {product.status ? 'Hoạt động' : 'Ngừng bán'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn-action btn-edit"
                        onClick={() => handleEdit(product)}
                        disabled={loading}
                      >
                        Sửa
                      </button>
                      <button 
                        className={`btn-action ${product.status ? 'btn-disable' : 'btn-enable'}`}
                        onClick={() => handleToggleStatus(product.id)}
                        disabled={loading}
                      >
                        {product.status ? 'Tắt' : 'Bật'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Products;