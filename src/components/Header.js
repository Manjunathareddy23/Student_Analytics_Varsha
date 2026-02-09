import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();

  const [showDropdown, setShowDropdown] =
    useState(false);

  const faculty =
    authService.getCurrentUser();

  const handleLogout = async () => {
    await authService.logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo-container">
          <div className="logo-circle">
            AS
          </div>
        </div>

        <div className="header-title">
          <h2>Audisankara AI</h2>
          <p>
            Student Performance and Risk
            Prediction
          </p>
        </div>
      </div>

      <div className="header-right">
        <div
          className="user-menu"
          onClick={() =>
            setShowDropdown(!showDropdown)
          }
        >
          <div className="user-icon">
            {faculty?.name
              ?.charAt(0)
              .toUpperCase()}
          </div>

          <span className="user-name">
            {faculty?.name}
          </span>

          {showDropdown && (
            <div className="dropdown-menu">
              <button
                onClick={() =>
                  navigate('/edit-profile')
                }
              >
                Edit Details
              </button>

              <button
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
