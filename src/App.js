import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Auth Pages
import Signup from './pages/auth/Signup';
import Login from './pages/auth/Login';
import OTPVerification from './pages/auth/OTPVerification';
import CreatePassword from './pages/auth/CreatePassword';

// Main Pages
import Home from './pages/Home';
import AddStudent from './pages/AddStudent';
import RecordEntry from './pages/RecordEntry';
import Dashboard from './pages/Dashboard';
import RiskAssessment from './pages/RiskAssessment';

// Components
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public Routes */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/verify-otp" element={<OTPVerification />} />
          <Route path="/create-password" element={<CreatePassword />} />
          
          {/* Protected Routes */}
          <Route path="/home" element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          } />
          <Route path="/add-student" element={
            <ProtectedRoute>
              <AddStudent />
            </ProtectedRoute>
          } />
          <Route path="/record-entry" element={
            <ProtectedRoute>
              <RecordEntry />
            </ProtectedRoute>
          } />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/risk-assessment" element={
            <ProtectedRoute>
              <RiskAssessment />
            </ProtectedRoute>
          } />
          
          {/* Default Route */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;