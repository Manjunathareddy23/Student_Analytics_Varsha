import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    {
      path: '/home',
      label: 'Home',
      icon: '🏠',
    },
    {
      path: '/add-student',
      label: 'Add Student',
      icon: '👤',
    },
    {
      path: '/record-entry',
      label: 'Record Entry',
      icon: '📝',
    },
    {
      path: '/dashboard',
      label: 'Dashboard',
      icon: '📊',
    },
    {
      path: '/risk-assessment',
      label: 'Risk Assessment',
      icon: '⚠️',
    },
  ];

  return (
    <div className="sidebar">
      <nav>
        <ul>
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={
                  location.pathname === item.path
                    ? 'active'
                    : ''
                }
              >
                <span className="menu-icon">
                  {item.icon}
                </span>
                <span className="menu-label">
                  {item.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
