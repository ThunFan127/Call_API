import React, { useState, useEffect } from 'react';
import { categoriesAPI } from '../../services/api';
import './Categories.css';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({
    name: ''
  });

  // Load categories on component mount
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const data = await categoriesAPI.getAllCategories();
      setCategories(data);
      setError('');
    } catch (err) {
      setError('Không thể tải danh sách danh mục: ' + err.message);
    } finally {
      setLoading(false);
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
      if (editingCategory) {
        await categoriesAPI.updateCategory(editingCategory.id, formData);
      } else {
        await categoriesAPI.createCategory(formData);
      }

      fetchCategories();
      resetForm();
      setError('');
    } catch (err) {
      setError('Lỗi khi lưu danh mục: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name
      // Bỏ status vì sẽ dùng nút toggle riêng
    });
    setIsFormOpen(true);
  };

  const handleToggleStatus = async (categoryId) => {
    setLoading(true);
    try {
      await categoriesAPI.toggleCategoryStatus(categoryId);
      fetchCategories();
      setError('');
    } catch (err) {
      setError('Lỗi khi thay đổi trạng thái: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: ''
    });
    setEditingCategory(null);
    setIsFormOpen(false);
  };

  return (
    <div className="categories-container">
      <div className="header">
        <h2 className="title">Quản lý Danh mục</h2>
        <button 
          className="btn-add"
          onClick={() => setIsFormOpen(true)}
          disabled={loading}
        >
          Thêm danh mục
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {/* Form Modal */}
      {isFormOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{editingCategory ? 'Sửa danh mục' : 'Thêm danh mục mới'}</h3>
              <button className="close-btn" onClick={resetForm}>×</button>
            </div>
            <form onSubmit={handleSubmit} className="form">
              <div className="form-group">
                <label>Tên danh mục:</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Nhập tên danh mục..."
                  required
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-submit" disabled={loading}>
                  {loading ? 'Đang lưu...' : (editingCategory ? 'Cập nhật' : 'Thêm mới')}
                </button>
                <button type="button" className="btn-cancel" onClick={resetForm}>
                  Hủy
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Categories Table */}
      <div className="table-container">
        {loading && <div className="loading">Đang tải...</div>}
        <table className="data-table">
          <thead>
            <tr>
              <th>STT</th>
              <th>Tên danh mục</th>
              <th>Trạng thái</th>
              <th>Chức năng</th>
            </tr>
          </thead>
          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td colSpan="4" className="no-data">
                  Chưa có danh mục nào
                </td>
              </tr>
            ) : (
              categories.map((category, index) => (
                <tr key={category.id}>
                  <td>{index + 1}</td>
                  <td className="category-name">{category.name}</td>
                  <td>
                    <span className={`status ${category.status ? 'active' : 'inactive'}`}>
                      {category.status ? 'Hoạt động' : 'Không hoạt động'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn-action btn-edit"
                        onClick={() => handleEdit(category)}
                        disabled={loading}
                      >
                        Sửa
                      </button>
                      <button 
                        className={`btn-action ${category.status ? 'btn-disable' : 'btn-enable'}`}
                        onClick={() => handleToggleStatus(category.id)}
                        disabled={loading}
                      >
                        {category.status ? 'Tắt' : 'Bật'}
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

export default Categories;