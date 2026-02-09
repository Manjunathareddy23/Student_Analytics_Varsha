import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import './Signup.css';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authService.signup(formData.name, formData.email);
      
      // Store name and email in localStorage for later steps
      localStorage.setItem('signup_name', formData.name);
      localStorage.setItem('signup_email', formData.email);
      
      // Navigate to OTP verification with state
      navigate('/verify-otp', { 
        state: { 
          email: formData.email, 
          name: formData.name,
          otp: response.otp // Only for development/testing
        } 
      });
    } catch (err) {
      setError(err.response?.data?.error || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Signup Form</h1>
        
        <div className="tab-buttons">
          <button onClick={() => navigate('/login')}>Login</button>
          <button className="active">Signup</button>
        </div>

        <form onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}
          
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            autoComplete="name"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            autoComplete="email"
          />

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit'}
          </button>

          <p className="info-text">
            Note: Password will not be required during signup. 
            You'll set your password after OTP verification.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;