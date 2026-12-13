import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { post, get, put, del, upload } from '../services/api';
import '../styles/AdminProducts.css';

function AdminProducts() {
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    original_price: '',
    category: 'Silk Sarees',
    badge: '',
    image: '',
    stock: '10'
  });

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const uploadImage = async () => {
    if (!imageFile) return null;
    const data = await upload('/upload/image', imageFile);
    return data.url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrl = form.image;
      
      if (imageFile) {
        imageUrl = await uploadImage();
      }

      const productData = {
        ...form,
        image: imageUrl
      };

      if (editingId) {
        await put(`/products/${editingId}`, productData);
        alert('Product updated!');
      } else {
        await post('/products', productData);
        alert('Product added!');
      }
      
      resetForm();
      fetchProducts();
    } catch (err) {
      alert('Error saving product');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm({
      name: '',
      description: '',
      price: '',
      original_price: '',
      category: 'Silk Sarees',
      badge: '',
      image: '',
      stock: '10'
    });
    setImageFile(null);
    setImagePreview('');
    setEditingId(null);
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      description: product.description || '',
      price: product.price,
      original_price: product.original_price || '',
      category: product.category || 'Silk Sarees',
      badge: product.badge || '',
      image: product.image || '',
      stock: product.stock || '10'
    });
    setEditingId(product.id);
    if (product.image) {
      setImagePreview(product.image);
    }
  };

  const fetchProducts = async () => {
    try {
      const data = await get('/products');
      setProducts(data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return;
    
    try {
      await del(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      alert('Error deleting product');
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="admin-page">
      <div className="admin-container">
        <h1 className="admin-title">Admin Dashboard</h1>
        
        <div className="admin-section">
          <h2>{editingId ? 'Update Product' : 'Add Product'}</h2>
          <form className="admin-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Product Name</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} className="form-input" required />
            </div>
            
            <div className="form-group">
              <label>Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} className="form-input" />
            </div>
            
            <div className="form-group">
              <label>Price</label>
              <input type="number" name="price" value={form.price} onChange={handleChange} className="form-input" required />
            </div>
            
            <div className="form-group">
              <label>Original Price</label>
              <input type="number" name="original_price" value={form.original_price} onChange={handleChange} className="form-input" />
            </div>
            
            <div className="form-group">
              <label>Category</label>
              <select name="category" value={form.category} onChange={handleChange} className="form-input">
                <option>Silk Sarees</option>
                <option>Linen Sarees</option>
                <option>Tissue Sarees</option>
                <option>Party Wear</option>
                <option>New Arrivals</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Badge</label>
              <select name="badge" value={form.badge} onChange={handleChange} className="form-input">
                <option value="">None</option>
                <option>New</option>
                <option>Bestseller</option>
                <option>Sale</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Product Image</label>
              <input 
                type="file" 
                accept="image/*"
                onChange={handleImageChange}
                className="form-input"
              />
              {imagePreview && (
                <img src={imagePreview} alt="Preview" style={{ width: '100px', marginTop: '10px', borderRadius: '8px' }} />
              )}
            </div>
            
            <div className="form-group">
              <label>Stock</label>
              <input type="number" name="stock" value={form.stock} onChange={handleChange} className="form-input" />
            </div>
            
            <button type="submit" className="login-button" disabled={loading}>
              {loading ? 'Saving...' : (editingId ? 'Update Product' : 'Add Product')}
            </button>
            
            {editingId && (
              <button type="button" onClick={resetForm} className="cancel-btn">
                Cancel
              </button>
            )}
          </form>
        </div>

        <div className="admin-section">
          <h2>Products List</h2>
          <div className="products-list">
            {products.map(product => (
              <div key={product.id} className="product-item">
                {product.image && <img src={product.image} alt={product.name} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '8px', marginBottom: '10px' }} />}
                <h3>{product.name}</h3>
                <p className="price">₹{product.price}</p>
                <div className="product-actions">
                  <Link to={`/products/${product.id}`} className="view-btn">View</Link>
                  <button onClick={() => handleEdit(product)} className="edit-btn">Edit</button>
                  <button onClick={() => deleteProduct(product.id)} className="delete-btn">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminProducts;