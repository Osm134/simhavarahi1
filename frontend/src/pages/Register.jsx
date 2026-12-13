import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { post } from '../services/api';
import '../styles/Login.css';

function Register() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        phone_number: '',
        password: '',
        confirmPassword: ''
    });
    
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (form.password !== form.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);

        try {
            await post('/auth/register', {
                name: form.name,
                email: form.email,
                phone_number: form.phone_number,
                password: form.password
            });

            alert('Registration successful! Please login.');
            navigate('/login');
        } catch (err) {
            setError(err.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <h1 className="login-title">Simha Varahi Collection</h1>
                <h2 className="login-subtitle">Create Your Account</h2>
                
                {error && <div className="error-message">{error}</div>}
                
                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" name="name" value={form.name} onChange={handleChange} className="form-input" required />
                    </div>
                    
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" name="email" value={form.email} onChange={handleChange} className="form-input" required />
                    </div>
                    
                    <div className="form-group">
                        <label>Phone Number</label>
                        <input type="tel" name="phone_number" value={form.phone_number} onChange={handleChange} className="form-input" />
                    </div>
                    
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" name="password" value={form.password} onChange={handleChange} className="form-input" required />
                    </div>
                    
                    <div className="form-group">
                        <label>Confirm Password</label>
                        <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} className="form-input" required />
                    </div>
                    
                    <button type="submit" className="login-button">Register</button>
                </form>
                
                <p className="login-footer">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;