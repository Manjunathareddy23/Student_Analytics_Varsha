// API Configuration
export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Year Options
export const YEAR_OPTIONS = [
  { value: '1', label: '1st Year' },
  { value: '2', label: '2nd Year' },
  { value: '3', label: '3rd Year' },
  { value: '4', label: '4th Year' }
];

// Gender Options
export const GENDER_OPTIONS = [
  { value: 'Male', label: 'Male' },
  { value: 'Female', label: 'Female' }
];

// Lab Type Options
export const LAB_TYPE_OPTIONS = [
  { value: 'internal', label: 'Internal' },
  { value: 'external', label: 'External' }
];

// Mid Exam Options
export const MID_TYPE_OPTIONS = [
  { value: 'mid1', label: 'Mid 1' },
  { value: 'mid2', label: 'Mid 2' }
];

// Subjects
export const SUBJECTS = [
  { value: 'AI', label: 'Artificial Intelligence' },
  { value: 'ML', label: 'Machine Learning' },
  { value: 'DL', label: 'Deep Learning' },
  { value: 'NLP', label: 'Natural Language Processing' },
  { value: 'Data Science', label: 'Data Science' },
  { value: 'CBML', label: 'CBML' }
];

// Months
export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

// Semester Options
export const SEMESTER_OPTIONS = [
  { value: 1, label: 'Semester 1' },
  { value: 2, label: 'Semester 2' },
  { value: 3, label: 'Semester 3' },
  { value: 4, label: 'Semester 4' },
  { value: 5, label: 'Semester 5' },
  { value: 6, label: 'Semester 6' },
  { value: 7, label: 'Semester 7' },
  { value: 8, label: 'Semester 8' }
];

// Assignment Numbers
export const ASSIGNMENT_NUMBERS = [1, 2, 3, 4, 5];

// Performance Levels
export const PERFORMANCE_LEVELS = {
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low'
};

// Risk Levels
export const RISK_LEVELS = {
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low'
};

// Colors
export const COLORS = {
  PRIMARY: '#667eea',
  SECONDARY: '#764ba2',
  SUCCESS: '#28a745',
  WARNING: '#ffc107',
  DANGER: '#dc3545',
  INFO: '#17a2b8'
};

// Chart Colors
export const CHART_COLORS = {
  high: '#28a745',
  medium: '#ffc107',
  low: '#dc3545'
};

// Local Storage Keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  FACULTY: 'faculty'
};

// Routes
export const ROUTES = {
  LOGIN: '/login',
  SIGNUP: '/signup',
  VERIFY_OTP: '/verify-otp',
  CREATE_PASSWORD: '/create-password',
  HOME: '/home',
  ADD_STUDENT: '/add-student',
  RECORD_ENTRY: '/record-entry',
  DASHBOARD: '/dashboard',
  RISK_ASSESSMENT: '/risk-assessment'
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Your session has expired. Please login again.',
  SERVER_ERROR: 'Server error. Please try again later.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  VALIDATION_ERROR: 'Please check your input and try again.'
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  SIGNUP_SUCCESS: 'Registration successful!',
  STUDENT_ADDED: 'Student added successfully!',
  RECORD_SAVED: 'Record saved successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!'
};

// Validation Rules
export const VALIDATION_RULES = {
  PASSWORD_MIN_LENGTH: 8,
  OTP_LENGTH: 6,
  MAX_MARKS_LAB: 100,
  MAX_MARKS_MID: 20,
  MAX_MARKS_ASSIGNMENT: 10,
  MAX_CGPA: 10
};