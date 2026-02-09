import React from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import './Home.css';

const Home = () => {
  return (
    <div className="app-layout">
      <Header />
      <Sidebar />

      <main className="main-content">
        <div className="home-container">
          <h1>Welcome to Audisankara AI</h1>
          <h2>
            Student Performance and Risk
            Prediction System
          </h2>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                👥
              </div>
              <h3>Student Management</h3>
              <p>
                Add and manage student records
                with comprehensive details
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                📊
              </div>
              <h3>Performance Tracking</h3>
              <p>
                Track labs, attendance, mids,
                and semester performance
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                📈
              </div>
              <h3>Analytics Dashboard</h3>
              <p>
                Visualize performance metrics
                with interactive charts
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                ⚠️
              </div>
              <h3>Risk Assessment</h3>
              <p>
                AI-powered predictions and
                recommendations
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
