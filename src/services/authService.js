import api from './api';

const authService = {
  /**
   * Faculty Signup - Step 1
   * @param {string} name - Faculty name
   * @param {string} email - Faculty email
   * @returns {Promise} Response with OTP details
   */
  signup: async (name, email) => {
    try {
      const response = await api.post('/faculty/signup/', { 
        name, 
        email 
      });
      
      console.log('Signup response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    }
  },

  /**
   * Verify OTP - Step 2
   * @param {string} email - Faculty email
   * @param {string} otp - 6-digit OTP
   * @returns {Promise} Response with verification status
   */
  verifyOTP: async (email, otp) => {
    try {
      const response = await api.post('/faculty/verify-otp/', { 
        email, 
        otp 
      });
      
      console.log('OTP verification response:', response.data);
      return response.data;
    } catch (error) {
      console.error('OTP verification error:', error);
      throw error;
    }
  },

  /**
   * Create Password - Step 3 (Final)
   * @param {string} email - Faculty email
   * @param {string} password - New password
   * @param {string} confirm_password - Confirm password
   * @param {string} name - Faculty name (optional, fallback)
   * @returns {Promise} Response with tokens and faculty data
   */
  createPassword: async (email, password, confirm_password, name = null) => {
    try {
      // Prepare payload
      const payload = {
        email,
        password,
        confirm_password,
      };
      
      // Include name if provided (important for backend)
      if (name) {
        payload.name = name;
      }
      
      console.log('Create password payload:', { 
        ...payload, 
        password: '***', 
        confirm_password: '***' 
      });
      
      const response = await api.post('/faculty/create-password/', payload);
      
      console.log('Create password response:', response.data);
      
      // Store authentication tokens
      if (response.data.access && response.data.refresh) {
        localStorage.setItem('access_token', response.data.access);
        localStorage.setItem('refresh_token', response.data.refresh);
        localStorage.setItem('faculty', JSON.stringify(response.data.faculty));
        
        console.log('Tokens stored successfully');
      }
      
      return response.data;
    } catch (error) {
      console.error('Create password error:', error);
      throw error;
    }
  },

  /**
   * Faculty Login
   * @param {string} email - Faculty email
   * @param {string} password - Faculty password
   * @returns {Promise} Response with tokens and faculty data
   */
  login: async (email, password) => {
    try {
      const response = await api.post('/faculty/login/', { 
        email, 
        password 
      });
      
      console.log('Login response:', response.data);
      
      // Store authentication tokens
      if (response.data.access && response.data.refresh) {
        localStorage.setItem('access_token', response.data.access);
        localStorage.setItem('refresh_token', response.data.refresh);
        localStorage.setItem('faculty', JSON.stringify(response.data.faculty));
        
        console.log('Login tokens stored successfully');
      }
      
      return response.data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  /**
   * Faculty Logout
   * @returns {Promise} Response
   */
  logout: async () => {
    try {
      const refreshToken = localStorage.getItem('refresh_token');
      
      if (refreshToken) {
        await api.post('/faculty/logout/', { refresh: refreshToken });
      }
      
      // Clear all localStorage data
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('faculty');
      localStorage.removeItem('signup_name');
      localStorage.removeItem('signup_email');
      
      console.log('Logout successful, localStorage cleared');
    } catch (error) {
      console.error('Logout error:', error);
      
      // Clear localStorage even if API call fails
      localStorage.clear();
    }
  },

  /**
   * Get Faculty Profile
   * @returns {Promise} Faculty profile data
   */
  getProfile: async () => {
    try {
      const response = await api.get('/faculty/profile/');
      return response.data;
    } catch (error) {
      console.error('Get profile error:', error);
      throw error;
    }
  },

  /**
   * Update Faculty Profile
   * @param {Object} data - Profile data to update
   * @returns {Promise} Updated faculty data
   */
  updateProfile: async (data) => {
    try {
      const response = await api.put('/faculty/update/', data);
      
      // Update stored faculty data
      if (response.data.faculty) {
        localStorage.setItem('faculty', JSON.stringify(response.data.faculty));
      }
      
      return response.data;
    } catch (error) {
      console.error('Update profile error:', error);
      throw error;
    }
  },

  /**
   * Check if user is authenticated
   * @returns {boolean} Authentication status
   */
  isAuthenticated: () => {
    const token = localStorage.getItem('access_token');
    return !!token;
  },

  /**
   * Get current logged-in faculty user
   * @returns {Object|null} Faculty data or null
   */
  getCurrentUser: () => {
    try {
      const faculty = localStorage.getItem('faculty');
      return faculty ? JSON.parse(faculty) : null;
    } catch (error) {
      console.error('Error parsing faculty data:', error);
      return null;
    }
  },

  /**
   * Get access token
   * @returns {string|null} Access token or null
   */
  getAccessToken: () => {
    return localStorage.getItem('access_token');
  },

  /**
   * Get refresh token
   * @returns {string|null} Refresh token or null
   */
  getRefreshToken: () => {
    return localStorage.getItem('refresh_token');
  },

  /**
   * Clear signup data from localStorage
   */
  clearSignupData: () => {
    localStorage.removeItem('signup_name');
    localStorage.removeItem('signup_email');
  }
};

export default authService;