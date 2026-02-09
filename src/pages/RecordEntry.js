import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import studentService from '../services/studentService';
import recordService from '../services/recordService';
import './RecordEntry.css';

const RecordEntry = () => {
  const [recordType, setRecordType] = useState('');
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const data = await studentService.listStudents();
      setStudents(data);
    } catch (err) {
      console.error('Failed to load students', err);
    }
  };

  const handleRecordTypeChange = (e) => {
    setRecordType(e.target.value);
    setFormData({});
    setError('');
    setSuccess('');
  };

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
      let response;
      switch (recordType) {
        case 'lab':
          response = await recordService.addLabRecord(formData);
          break;
        case 'attendance':
          response = await recordService.addAttendanceRecord(formData);
          break;
        case 'mid':
          response = await recordService.addMidExam(formData);
          break;
        case 'assignment':
          response = await recordService.addAssignment(formData);
          break;
        case 'semester':
          response = await recordService.addSemesterRecord(formData);
          break;
        default:
          throw new Error('Invalid record type');
      }
      setSuccess('Record added successfully!');
      setFormData({});
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add record');
    } finally {
      setLoading(false);
    }
  };

  const renderForm = () => {
    if (!recordType) {
      return (
        <div className="info-box">
          <p>Please select a record type to continue</p>
        </div>
      );
    }

    const commonFields = (
      <div className="form-group">
        <label>Student <span className="required">*</span></label>
        <select
          name="student"
          className="form-control"
          value={formData.student || ''}
          onChange={handleChange}
          required
        >
          <option value="">Select Student</option>
          {students.map((student) => (
            <option key={student.student_id} value={student.student_id}>
              {student.student_id} - {student.name}
            </option>
          ))}
        </select>
      </div>
    );

    switch (recordType) {
      case 'lab':
        return (
          <>
            {commonFields}
            <div className="form-group">
              <label>Lab Type <span className="required">*</span></label>
              <select
                name="lab_type"
                className="form-control"
                value={formData.lab_type || ''}
                onChange={handleChange}
                required
              >
                <option value="">Select Type</option>
                <option value="internal">Internal</option>
                <option value="external">External</option>
              </select>
            </div>
            <div className="form-group">
              <label>Marks <span className="required">*</span></label>
              <input
                type="number"
                name="marks"
                className="form-control"
                value={formData.marks || ''}
                onChange={handleChange}
                min="0"
                max="100"
                placeholder="Out of 100"
                required
              />
            </div>
          </>
        );

      case 'attendance':
        return (
          <>
            {commonFields}
            <div className="form-group">
              <label>Month <span className="required">*</span></label>
              <select
                name="month"
                className="form-control"
                value={formData.month || ''}
                onChange={handleChange}
                required
              >
                <option value="">Select Month</option>
                {['January', 'February', 'March', 'April', 'May', 'June',
                  'July', 'August', 'September', 'October', 'November', 'December'].map(month => (
                  <option key={month} value={month}>{month}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Year <span className="required">*</span></label>
              <input
                type="number"
                name="year"
                className="form-control"
                value={formData.year || new Date().getFullYear()}
                onChange={handleChange}
                min="2020"
                max="2030"
                required
              />
            </div>
            <div className="form-group">
              <label>Percentage <span className="required">*</span></label>
              <input
                type="number"
                name="percentage"
                className="form-control"
                value={formData.percentage || ''}
                onChange={handleChange}
                min="0"
                max="100"
                step="0.01"
                placeholder="0-100%"
                required
              />
            </div>
          </>
        );

      case 'mid':
        return (
          <>
            {commonFields}
            <div className="form-group">
              <label>Mid Type <span className="required">*</span></label>
              <select
                name="mid_type"
                className="form-control"
                value={formData.mid_type || ''}
                onChange={handleChange}
                required
              >
                <option value="">Select Type</option>
                <option value="mid1">Mid 1</option>
                <option value="mid2">Mid 2</option>
              </select>
            </div>
            <div className="form-group">
              <label>Subject <span className="required">*</span></label>
              <select
                name="subject"
                className="form-control"
                value={formData.subject || ''}
                onChange={handleChange}
                required
              >
                <option value="">Select Subject</option>
                <option value="AI">Artificial Intelligence</option>
                <option value="ML">Machine Learning</option>
                <option value="DL">Deep Learning</option>
                <option value="NLP">Natural Language Processing</option>
                <option value="Data Science">Data Science</option>
                <option value="CBML">CBML</option>
              </select>
            </div>
            <div className="form-group">
              <label>Marks <span className="required">*</span></label>
              <input
                type="number"
                name="marks"
                className="form-control"
                value={formData.marks || ''}
                onChange={handleChange}
                min="0"
                max="20"
                placeholder="Out of 20"
                required
              />
            </div>
          </>
        );

      case 'assignment':
        return (
          <>
            {commonFields}
            <div className="form-group">
              <label>Assignment Number <span className="required">*</span></label>
              <select
                name="assignment_number"
                className="form-control"
                value={formData.assignment_number || ''}
                onChange={handleChange}
                required
              >
                <option value="">Select Assignment</option>
                <option value="1">Assignment 1</option>
                <option value="2">Assignment 2</option>
                <option value="3">Assignment 3</option>
                <option value="4">Assignment 4</option>
                <option value="5">Assignment 5</option>
              </select>
            </div>
            <div className="form-group">
              <label>Marks <span className="required">*</span></label>
              <input
                type="number"
                name="marks"
                className="form-control"
                value={formData.marks || ''}
                onChange={handleChange}
                min="0"
                max="10"
                placeholder="Out of 10"
                required
              />
            </div>
          </>
        );

      case 'semester':
        return (
          <>
            {commonFields}
            <div className="form-group">
              <label>Semester <span className="required">*</span></label>
              <select
                name="semester"
                className="form-control"
                value={formData.semester || ''}
                onChange={handleChange}
                required
              >
                <option value="">Select Semester</option>
                {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                  <option key={sem} value={sem}>Semester {sem}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>CGPA <span className="required">*</span></label>
              <input
                type="number"
                name="cgpa"
                className="form-control"
                value={formData.cgpa || ''}
                onChange={handleChange}
                min="0"
                max="10"
                step="0.01"
                placeholder="Out of 10"
                required
              />
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="app-layout">
      <Header />
      <Sidebar />
      <main className="main-content">
        <div className="page-container">
          <h1 className="page-title">Record Entry</h1>

          <div className="card">
            <div className="record-type-selector">
              <label>Select Record Type <span className="required">*</span></label>
              <select
                className="form-control record-type-select"
                value={recordType}
                onChange={handleRecordTypeChange}
              >
                <option value="">-- Select Record Type --</option>
                <option value="lab">Lab Records</option>
                <option value="attendance">Attendance</option>
                <option value="mid">Mid Exams</option>
                <option value="assignment">Assignments</option>
                <option value="semester">Semester CGPA</option>
              </select>
            </div>

            {recordType && (
              <form onSubmit={handleSubmit} className="record-form">
                {error && <div className="error-message">{error}</div>}
                {success && <div className="success-message">{success}</div>}

                <div className="form-grid">
                  {renderForm()}
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Saving...' : 'Save Record'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setFormData({});
                      setRecordType('');
                    }}
                  >
                    Reset
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default RecordEntry;