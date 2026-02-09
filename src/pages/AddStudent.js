import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import studentService from '../services/studentService';
import './AddStudent.css';

const AddStudent = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    student_id: '',
    name: '',
    email: '',
    year: '1',
    branch: '',
    department: '',
    section: '',
    gender: 'Male'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await studentService.addStudent(formData);
      setSuccess('Student added successfully!');
      
      // Reset form after 2 seconds
      setTimeout(() => {
        setFormData({
          student_id: '',
          name: '',
          email: '',
          year: '1',
          branch: '',
          department: '',
          section: '',
          gender: 'Male'
        });
        setSuccess('');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.student_id?.[0] || 'Failed to add student');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-layout">
      <Header />
      <Sidebar />
      <main className="main-content">
        <div className="page-container">
          <h1 className="page-title">Add Student</h1>

          <div className="card">
            <form onSubmit={handleSubmit}>
              {error && <div className="error-message">{error}</div>}
              {success && <div className="success-message">{success}</div>}

              <div className="form-grid">
                <div className="form-group">
                  <label>Student ID <span className="required">*</span></label>
                  <input
                    type="text"
                    name="student_id"
                    className="form-control"
                    value={formData.student_id}
                    onChange={handleChange}
                    placeholder="e.g., S001"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Name <span className="required">*</span></label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Student name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="student@example.com"
                  />
                </div>

                <div className="form-group">
                  <label>Year <span className="required">*</span></label>
                  <select
                    name="year"
                    className="form-control"
                    value={formData.year}
                    onChange={handleChange}
                    required
                  >
                    <option value="1">1st Year</option>
                    <option value="2">2nd Year</option>
                    <option value="3">3rd Year</option>
                    <option value="4">4th Year</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Branch <span className="required">*</span></label>
                  <input
                    type="text"
                    name="branch"
                    className="form-control"
                    value={formData.branch}
                    onChange={handleChange}
                    placeholder="e.g., CSE, ECE, EEE"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Department</label>
                  <input
                    type="text"
                    name="department"
                    className="form-control"
                    value={formData.department}
                    onChange={handleChange}
                    placeholder="Department"
                  />
                </div>

                <div className="form-group">
                  <label>Section <span className="required">*</span></label>
                  <input
                    type="text"
                    name="section"
                    className="form-control"
                    value={formData.section}
                    onChange={handleChange}
                    placeholder="e.g., A, B, C"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Gender <span className="required">*</span></label>
                  <select
                    name="gender"
                    className="form-control"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? 'Adding Student...' : 'Add Student'}
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => navigate('/home')}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AddStudent;