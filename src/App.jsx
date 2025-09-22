import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Products from './components/Products/Products'
import Categories from './components/Categories/Categories'

function App() {
  return (
    <Router>
      <div>
        <nav style={{ padding: '20px', backgroundColor: '#f5f5f5', marginBottom: '20px' }}>
          <h1 style={{ margin: '0 0 15px 0' }}>Quản lý Sản phẩm & Danh mục</h1>
          <Link to="/products" style={{ marginRight: '20px', textDecoration: 'none', color: '#007bff' }}>
            Sản phẩm
          </Link>
          <Link to="/categories" style={{ textDecoration: 'none', color: '#007bff' }}>
            Danh mục
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/products" element={<Products />} />
          <Route path="/categories" element={<Categories />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App