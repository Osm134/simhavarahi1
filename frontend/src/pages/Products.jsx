import { useState, useEffect } from 'react';
import { get } from '../services/api';
import { formatINR } from '../data';
import { Link } from 'react-router-dom';
import '../styles/Products.css';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await get('/products');
      setProducts(data);
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const calculateDiscount = (price, originalPrice) => {
    if (!originalPrice || !price) return 0;
    return Math.round((1 - price / originalPrice) * 100);
  };

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  return (
    <div className="products-page">
      <div className="products-container">
        <h1 className="products-title">Our Collection</h1>
        
        <div className="filter-bar">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === 'Silk Sarees' ? 'active' : ''}`}
            onClick={() => setFilter('Silk Sarees')}
          >
            Silk Sarees
          </button>
          <button 
            className={`filter-btn ${filter === 'Linen Sarees' ? 'active' : ''}`}
            onClick={() => setFilter('Linen Sarees')}
          >
            Linen Sarees
          </button>
          <button 
            className={`filter-btn ${filter === 'Tissue Sarees' ? 'active' : ''}`}
            onClick={() => setFilter('Tissue Sarees')}
          >
            Tissue Sarees
          </button>
          <button 
            className={`filter-btn ${filter === 'Party Wear' ? 'active' : ''}`}
            onClick={() => setFilter('Party Wear')}
          >
            Party Wear
          </button>
        </div>

        <div className="products-grid">
          {filteredProducts.map(product => {
            const discount = calculateDiscount(product.price, product.original_price);
            return (
              <div key={product.id} className="product-card">
                <Link to={`/products/${product.id}`} className="product-image-link">
                  <div className="product-image-wrapper">
                    {product.image && (
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="product-image"
                      />
                    )}
                    {discount > 0 && (
                      <div className="discount-badge">
                        <span className="discount-icon">%</span>
                        <span className="discount-text">{discount}% OFF</span>
                      </div>
                    )}
                    {product.badge && (
                      <span className={`product-badge ${product.badge === 'New' ? 'new' : 'best'}`}>
                        {product.badge}
                      </span>
                    )}
                  </div>
                </Link>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-price">
                    <span className="current-price">{formatINR(product.price)}</span>
                    {product.original_price && (
                      <span className="original-price">{formatINR(product.original_price)}</span>
                    )}
                  </div>
                  <div className="product-meta">
                    <span className="product-category">{product.category}</span>
                    <span className="product-stock">Stock: {product.stock}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="no-products">No products found</div>
        )}
      </div>
    </div>
  );
}

export default Products;
