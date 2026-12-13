// src/pages/Login.jsx
import React, { useState } from 'react';
import '../styles/Login.css';

const Login = () => {
  // State to store form data
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login data:', formData);
    alert(`Email: ${formData.email}\nPassword: ${formData.password}`);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h1 className="login-title">Simha Varahi Collection</h1>
        <h2 className="login-subtitle">Login to Your Account</h2>
        
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              name="email"
              placeholder="Enter your email" 
              className="form-input"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password"
              placeholder="Enter your password" 
              className="form-input"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          
          <button type="submit" className="login-button">
            Login
          </button>
        </form>
        
        <p className="login-footer">
          Don't have an account? <a href="/register">Register</a>
        </p>
      </div>
    </div>
  );
};

export default Login;