import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { get } from '../services/api';
import { formatINR } from '../data';
import '../styles/ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const data = await get('/products');
      const found = data.find(p => p.id === parseInt(id));
      setProduct(found);
    } catch (err) {
      console.error('Error fetching product:', err);
    } finally {
      setLoading(false);
    }
  };

  const calculateDiscount = (price, originalPrice) => {
    if (!originalPrice || !price) return 0;
    return Math.round((1 - price / originalPrice) * 100);
  };

  if (loading) {
    return <div className="loading">Loading product...</div>;
  }

  if (!product) {
    return <div className="product-detail-page">
      <div className="product-detail-container">
        <h1>Product not found</h1>
        <Link to="/products" className="back-btn">Back to Products</Link>
      </div>
    </div>;
  }

  const discount = calculateDiscount(product.price, product.original_price);

  return (
    <div className="product-detail-page">
      <div className="product-detail-container">
        <Link to="/products" className="back-link">← Back to Products</Link>
        
        <div className="product-detail-content">
          <div className="product-image-section">
            {product.image && (
              <img 
                src={product.image} 
                alt={product.name} 
                className="product-detail-image"
              />
            )}
            {discount > 0 && (
              <div className="discount-badge-large">
                <span className="discount-icon">%</span>
                <span className="discount-text">{discount}% OFF</span>
              </div>
            )}
            {product.badge && (
              <span className={`product-badge-large ${product.badge === 'New' ? 'new' : 'best'}`}>
                {product.badge}
              </span>
            )}
          </div>

          <div className="product-info-section">
            <span className="product-category-detail">{product.category}</span>
            <h1 className="product-name-detail">{product.name}</h1>
            
            <div className="product-price-detail">
              <span className="current-price-detail">{formatINR(product.price)}</span>
              {product.original_price && (
                <span className="original-price-detail">{formatINR(product.original_price)}</span>
              )}
              {discount > 0 && (
                <span className="discount-text-detail">({discount}% Off)</span>
              )}
            </div>

            <p className="product-description-detail">{product.description}</p>

            <div className="product-meta-detail">
              <div className="meta-item">
                <span className="meta-label">Category:</span>
                <span className="meta-value">{product.category}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Stock:</span>
                <span className="meta-value">{product.stock} available</span>
              </div>
            </div>

            <div className="quantity-selector">
              <label>Quantity:</label>
              <div className="quantity-controls">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="quantity-btn"
                >
                  -
                </button>
                <span className="quantity-value">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="quantity-btn"
                >
                  +
                </button>
              </div>
            </div>

            <div className="action-buttons">
              <button className="add-to-cart-btn">Add to Cart</button>
              <button className="wishlist-btn">♡ Add to Wishlist</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
