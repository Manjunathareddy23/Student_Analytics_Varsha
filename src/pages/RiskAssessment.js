import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import analyticsService from '../services/analyticsService';
import studentService from '../services/studentService';
import './RiskAssessment.css';

const RiskAssessment = () => {
  const [sections, setSections] = useState([]);
  const [selectedSection, setSelectedSection] = useState('');
  const [selectedMetric, setSelectedMetric] = useState('');
  const [assessments, setAssessments] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadSections();
  }, []);

  useEffect(() => {
    if (selectedSection || selectedMetric) {
      loadRiskAssessments();
    }
  }, [selectedSection, selectedMetric]);

  const loadSections = async () => {
    try {
      const data = await studentService.getSections();
      setSections(data);
    } catch (err) {
      console.error('Failed to load sections', err);
    }
  };

  const loadRiskAssessments = async () => {
    setLoading(true);
    try {
      const filters = {};
      if (selectedSection) filters.section = selectedSection;
      if (selectedMetric) filters.metric = selectedMetric;
      
      const data = await analyticsService.getRiskAssessment(filters);
      setAssessments(data.assessments || []);
    } catch (err) {
      console.error('Failed to load risk assessments', err);
    } finally {
      setLoading(false);
    }
  };

  const loadStudentDetails = async (studentId) => {
    try {
      const data = await analyticsService.getStudentAnalysis(studentId);
      setSelectedStudent(data);
    } catch (err) {
      console.error('Failed to load student details', err);
    }
  };

  const getRiskBadgeClass = (riskLevel) => {
    switch (riskLevel) {
      case 'high':
        return 'risk-badge-high';
      case 'medium':
        return 'risk-badge-medium';
      case 'low':
        return 'risk-badge-low';
      default:
        return '';
    }
  };

  const getRiskIcon = (riskLevel) => {
    switch (riskLevel) {
      case 'high':
        return '🔴';
      case 'medium':
        return '🟡';
      case 'low':
        return '🟢';
      default:
        return '⚪';
    }
  };

  return (
    <div className="app-layout">
      <Header />
      <Sidebar />
      <main className="main-content">
        <div className="page-container">
          <h1 className="page-title">Risk Assessment & Recommendations</h1>

          {/* Filters */}
          <div className="card">
            <h2 className="card-title">Filter Students</h2>
            <div className="filters">
              <div className="filter-group">
                <label>Section</label>
                <select
                  className="form-control"
                  value={selectedSection}
                  onChange={(e) => setSelectedSection(e.target.value)}
                >
                  <option value="">All Sections</option>
                  {sections.map((section) => (
                    <option key={section} value={section}>
                      Section {section}
                    </option>
                  ))}
                </select>
              </div>
              <div className="filter-group">
                <label>Metric Focus</label>
                <select
                  className="form-control"
                  value={selectedMetric}
                  onChange={(e) => setSelectedMetric(e.target.value)}
                >
                  <option value="">All Metrics</option>
                  <option value="attendance">Attendance</option>
                  <option value="lab">Lab Performance</option>
                  <option value="mid">Mid Exams</option>
                  <option value="assignment">Assignments</option>
                  <option value="overall">Overall Performance</option>
                </select>
              </div>
            </div>
          </div>

          {/* Risk Assessment Results */}
          {loading ? (
            <div className="loading">Loading assessments...</div>
          ) : assessments.length > 0 ? (
            <div className="assessments-grid">
              {assessments.map((assessment) => (
                <div
                  key={assessment.student_id}
                  className="assessment-card"
                  onClick={() => loadStudentDetails(assessment.student_id)}
                >
                  <div className="assessment-header">
                    <div className="student-info">
                      <h3>{assessment.name}</h3>
                      <p className="student-id">ID: {assessment.student_id}</p>
                      <p className="student-section">Section: {assessment.section}</p>
                    </div>
                    <div className={`risk-badge ${getRiskBadgeClass(assessment.risk_level)}`}>
                      <span className="risk-icon">{getRiskIcon(assessment.risk_level)}</span>
                      <span className="risk-text">{assessment.risk_level.toUpperCase()}</span>
                    </div>
                  </div>

                  <div className="recommendations-preview">
                    <p className="recommendations-count">
                      {assessment.recommendations.length} Recommendation{assessment.recommendations.length !== 1 ? 's' : ''}
                    </p>
                    {assessment.recommendations.slice(0, 2).map((rec, index) => (
                      <div key={index} className="recommendation-item">
                        <strong>{rec.category}:</strong> {rec.issue}
                      </div>
                    ))}
                    {assessment.recommendations.length > 2 && (
                      <p className="more-recommendations">
                        +{assessment.recommendations.length - 2} more...
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card">
              <p className="no-data">No risk assessments available. Please select filters or add student records.</p>
            </div>
          )}

          {/* Detailed Student Assessment Modal */}
          {selectedStudent && (
            <div className="modal-overlay" onClick={() => setSelectedStudent(null)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={() => setSelectedStudent(null)}>
                  ×
                </button>
                
                <h2>Detailed Assessment: {selectedStudent.student.name}</h2>
                <div className="student-details">
                  <p><strong>Student ID:</strong> {selectedStudent.student.id}</p>
                  <p><strong>Section:</strong> {selectedStudent.student.section}</p>
                  <p><strong>Year:</strong> {selectedStudent.student.year}</p>
                  <p><strong>Branch:</strong> {selectedStudent.student.branch}</p>
                </div>

                <div className={`risk-level-display ${getRiskBadgeClass(selectedStudent.risk_assessment.risk_level)}`}>
                  <h3>Risk Level: {selectedStudent.risk_assessment.risk_level.toUpperCase()}</h3>
                  <p>Overall Score: {selectedStudent.risk_assessment.overall_score.toFixed(2)}%</p>
                </div>

                <div className="performance-metrics">
                  <h3>Performance Metrics</h3>
                  <div className="metrics-grid">
                    {selectedStudent.performance_metrics.avg_attendance > 0 && (
                      <div className="metric-item">
                        <span className="metric-label">Attendance</span>
                        <span className="metric-value">{selectedStudent.performance_metrics.avg_attendance.toFixed(2)}%</span>
                      </div>
                    )}
                    {selectedStudent.performance_metrics.lab_avg > 0 && (
                      <div className="metric-item">
                        <span className="metric-label">Lab Average</span>
                        <span className="metric-value">{selectedStudent.performance_metrics.lab_avg.toFixed(2)}%</span>
                      </div>
                    )}
                    {selectedStudent.performance_metrics.mid_avg > 0 && (
                      <div className="metric-item">
                        <span className="metric-label">Mid Exam Average</span>
                        <span className="metric-value">{selectedStudent.performance_metrics.mid_avg.toFixed(2)}%</span>
                      </div>
                    )}
                    {selectedStudent.performance_metrics.assignment_avg > 0 && (
                      <div className="metric-item">
                        <span className="metric-label">Assignment Average</span>
                        <span className="metric-value">{selectedStudent.performance_metrics.assignment_avg.toFixed(2)}%</span>
                      </div>
                    )}
                    {selectedStudent.performance_metrics.cgpa > 0 && (
                      <div className="metric-item">
                        <span className="metric-label">CGPA</span>
                        <span className="metric-value">{selectedStudent.performance_metrics.cgpa.toFixed(2)}/10</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="detailed-recommendations">
                  <h3>Recommendations & Action Items</h3>
                  {selectedStudent.risk_assessment.recommendations.map((rec, index) => (
                    <div key={index} className="detailed-rec-card">
                      <h4>{rec.category}</h4>
                      <p className="rec-issue"><strong>Issue:</strong> {rec.issue}</p>
                      <p className="rec-recommendation"><strong>Recommendation:</strong> {rec.recommendation}</p>
                      <div className="action-items">
                        <strong>Action Items:</strong>
                        <ul>
                          {rec.action_items.map((action, idx) => (
                            <li key={idx}>{action}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default RiskAssessment;