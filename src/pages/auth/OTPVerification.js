import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import authService from '../../services/authService';
import './OTPVerification.css';

const OTPVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get email and name from location state or localStorage
  const email = location.state?.email || localStorage.getItem('signup_email');
  const name = location.state?.name || localStorage.getItem('signup_name');
  const devOtp = location.state?.otp; // For development only

  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  // Redirect to signup if email is not available
  useEffect(() => {
    if (!email) {
      navigate('/signup');
    }
  }, [email, navigate]);

  // Resend timer countdown
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  // Show dev OTP in console for testing (development only)
  useEffect(() => {
    if (devOtp && process.env.NODE_ENV === 'development') {
      console.log('🔐 Development OTP:', devOtp);
    }
  }, [devOtp]);

  if (!email) {
    return null;
  }

  const handleChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // Only digits
    if (value.length <= 6) {
      setOtp(value);
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validate OTP length
    if (otp.length !== 6) {
      setError('OTP must be 6 digits');
      setLoading(false);
      return;
    }

    try {
      const response = await authService.verifyOTP(email, otp);
      
      console.log('OTP verification successful:', response);
      
      // Navigate to create password page with email and name
      navigate('/create-password', { 
        state: { 
          email: email,
          name: name 
        } 
      });
    } catch (err) {
      console.error('OTP verification error:', err);
      setError(err.response?.data?.error || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (resendTimer > 0) return;
    
    setLoading(true);
    setError('');
    setOtp('');

    try {
      const response = await authService.signup(name || 'User', email);
      
      // Set resend timer to 60 seconds
      setResendTimer(60);
      
      // Show success message
      alert('OTP resent successfully! Please check your email.');
      
      // Show new OTP in console for development
      if (response.otp && process.env.NODE_ENV === 'development') {
        console.log('🔐 New Development OTP:', response.otp);
      }
    } catch (err) {
      console.error('Resend OTP error:', err);
      setError('Failed to resend OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Verify OTP</h1>
        <p className="subtitle">
          Enter the 6-digit code sent to<br />
          <strong>{email}</strong>
        </p>

        {process.env.NODE_ENV === 'development' && devOtp && (
          <div className="dev-otp-notice">
            <p>📧 Check your console for the OTP (Development Mode)</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}

          <div className="otp-input-container">
            <input
              type="text"
              inputMode="numeric"
              maxLength="6"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={handleChange}
              className="otp-input"
              autoFocus
              required
              disabled={loading}
            />
            <div className="otp-helper">
              {otp.length}/6 digits
            </div>
          </div>

          <button 
            type="submit" 
            className="submit-btn" 
            disabled={loading || otp.length !== 6}
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>

          <div className="resend-section">
            <p>Didn't receive the code?</p>
            <button 
              type="button" 
              onClick={handleResendOTP} 
              className="resend-btn"
              disabled={loading || resendTimer > 0}
            >
              {resendTimer > 0 
                ? `Resend OTP in ${resendTimer}s` 
                : 'Resend OTP'
              }
            </button>
          </div>

          <button 
            type="button" 
            className="back-btn"
            onClick={() => navigate('/signup')}
          >
            ← Back to Signup
          </button>
        </form>
      </div>
    </div>
  );
};

export default OTPVerification;