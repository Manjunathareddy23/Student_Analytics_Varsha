import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import authService from '../../services/authService';
import './CreatePassword.css';

const CreatePassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get email and name from location state or localStorage
  const email = location.state?.email || localStorage.getItem('signup_email');
  const name = location.state?.name || localStorage.getItem('signup_name');

  const [formData, setFormData] = useState({
    password: '',
    confirm_password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({
    minLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasNumber: false
  });

  // Redirect to signup if email is not available
  useEffect(() => {
    if (!email) {
      navigate('/signup');
    }
  }, [email, navigate]);

  // Check password requirements in real-time
  useEffect(() => {
    const password = formData.password;
    setPasswordStrength({
      minLength: password.length >= 8,
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasNumber: /[0-9]/.test(password)
    });
  }, [formData.password]);

  if (!email) {
    return null;
  }

  const validatePassword = (password) => {
    if (password.length < 8) {
      return 'Password must be at least 8 characters long';
    }
    if (!/[A-Z]/.test(password)) {
      return 'Password must contain at least one uppercase letter';
    }
    if (!/[a-z]/.test(password)) {
      return 'Password must contain at least one lowercase letter';
    }
    if (!/[0-9]/.test(password)) {
      return 'Password must contain at least one number';
    }
    return null;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validate password
    const passwordError = validatePassword(formData.password);
    if (passwordError) {
      setError(passwordError);
      setLoading(false);
      return;
    }

    // Check if passwords match
    if (formData.password !== formData.confirm_password) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    // Check if name is available
    if (!name) {
      setError('Name is missing. Please start the registration process again.');
      setLoading(false);
      setTimeout(() => navigate('/signup'), 2000);
      return;
    }

    try {
      console.log('Creating password for:', email, 'with name:', name);
      
      const response = await authService.createPassword(
        email,
        formData.password,
        formData.confirm_password,
        name
      );
      
      console.log('Password created successfully:', response);
      
      // Clear localStorage after successful registration
      localStorage.removeItem('signup_name');
      localStorage.removeItem('signup_email');
      
      // Navigate to home page
      navigate('/home');
    } catch (err) {
      console.error('Create password error:', err);
      
      // Handle specific error cases
      if (err.response?.status === 400) {
        const errorData = err.response.data;
        if (errorData.error) {
          setError(errorData.error);
        } else if (errorData.password) {
          setError(errorData.password[0]);
        } else {
          setError('Failed to create password. Please try again.');
        }
      } else {
        setError('Failed to create password. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = () => {
    return (
      passwordStrength.minLength &&
      passwordStrength.hasUppercase &&
      passwordStrength.hasLowercase &&
      passwordStrength.hasNumber &&
      formData.password === formData.confirm_password &&
      formData.confirm_password !== ''
    );
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Create Password</h1>
        <p className="subtitle">
          Set a strong password for <strong>{name}</strong>
        </p>

        <form onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label>New Password</label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Enter new password"
                value={formData.password}
                onChange={handleChange}
                required
                autoComplete="new-password"
                disabled={loading}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex="-1"
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              name="confirm_password"
              placeholder="Confirm your password"
              value={formData.confirm_password}
              onChange={handleChange}
              required
              autoComplete="new-password"
              disabled={loading}
            />
            {formData.confirm_password && formData.password !== formData.confirm_password && (
              <small className="password-mismatch">Passwords do not match</small>
            )}
            {formData.confirm_password && formData.password === formData.confirm_password && (
              <small className="password-match">✓ Passwords match</small>
            )}
          </div>

          <div className="password-requirements">
            <p className="requirements-title">Password must contain:</p>
            <ul>
              <li className={passwordStrength.minLength ? 'valid' : ''}>
                <span className="check-icon">{passwordStrength.minLength ? '✓' : '○'}</span>
                At least 8 characters
              </li>
              <li className={passwordStrength.hasUppercase ? 'valid' : ''}>
                <span className="check-icon">{passwordStrength.hasUppercase ? '✓' : '○'}</span>
                One uppercase letter (A-Z)
              </li>
              <li className={passwordStrength.hasLowercase ? 'valid' : ''}>
                <span className="check-icon">{passwordStrength.hasLowercase ? '✓' : '○'}</span>
                One lowercase letter (a-z)
              </li>
              <li className={passwordStrength.hasNumber ? 'valid' : ''}>
                <span className="check-icon">{passwordStrength.hasNumber ? '✓' : '○'}</span>
                One number (0-9)
              </li>
            </ul>
          </div>

          <button 
            type="submit" 
            className="submit-btn" 
            disabled={loading || !isFormValid()}
          >
            {loading ? 'Creating Account...' : 'Create Password & Complete Registration'}
          </button>

          <button 
            type="button" 
            className="back-btn"
            onClick={() => navigate('/verify-otp', { state: { email, name } })}
            disabled={loading}
          >
            ← Back to OTP Verification
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePassword;