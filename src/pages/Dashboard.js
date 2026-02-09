import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import analyticsService from '../services/analyticsService';
import studentService from '../services/studentService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './Dashboard.css';

const Dashboard = () => {
  const [sectionData, setSectionData] = useState([]);
  const [sections, setSections] = useState([]);
  const [selectedSection, setSelectedSection] = useState('');
  const [selectedMetric, setSelectedMetric] = useState('mid');
  const [filteredData, setFilteredData] = useState(null);
  const [toppers, setToppers] = useState([]);
  const [loading, setLoading] = useState(true);

  const COLORS = {
    high: '#28a745',
    medium: '#ffc107',
    low: '#dc3545'
  };

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    if (selectedSection && selectedMetric) {
      loadFilteredData();
    }
  }, [selectedSection, selectedMetric]);

  const loadInitialData = async () => {
    try {
      const [sectionPerformance, sectionsList] = await Promise.all([
        analyticsService.getSectionPerformance(),
        studentService.getSections()
      ]);
      
      setSectionData(sectionPerformance);
      setSections(sectionsList);
      
      if (sectionsList.length > 0) {
        setSelectedSection(sectionsList[0]);
      }
      
      loadToppers();
    } catch (err) {
      console.error('Failed to load data', err);
    } finally {
      setLoading(false);
    }
  };

  const loadFilteredData = async () => {
    try {
      const data = await analyticsService.getFilteredDashboard(selectedSection, selectedMetric);
      setFilteredData(data);
    } catch (err) {
      console.error('Failed to load filtered data', err);
    }
  };

  const loadToppers = async () => {
    try {
      const data = await analyticsService.getToppers({ metric: 'mid', limit: 10 });
      setToppers(data.toppers || []);
    } catch (err) {
      console.error('Failed to load toppers', err);
    }
  };

  const getPerformanceChartData = () => {
    return sectionData.map(section => ({
      name: `Section ${section.section}`,
      High: section.high_performers,
      Medium: section.medium_performers,
      Low: section.low_performers
    }));
  };

  const getPieChartData = (section) => {
    return [
      { name: 'High Performers', value: section.high_performers, color: COLORS.high },
      { name: 'Medium Performers', value: section.medium_performers, color: COLORS.medium },
      { name: 'Low Performers', value: section.low_performers, color: COLORS.low }
    ];
  };

  if (loading) {
    return (
      <div className="app-layout">
        <Header />
        <Sidebar />
        <main className="main-content">
          <div className="loading">Loading dashboard...</div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="app-layout">
      <Header />
      <Sidebar />
      <main className="main-content">
        <div className="page-container">
          <h1 className="page-title">Performance Dashboard</h1>

          {/* Overall Section Performance */}
          <div className="card">
            <h2 className="card-title">Section-wise Performance Overview</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={getPerformanceChartData()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="High" fill={COLORS.high} />
                <Bar dataKey="Medium" fill={COLORS.medium} />
                <Bar dataKey="Low" fill={COLORS.low} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Section Details Cards */}
          <div className="section-cards-grid">
            {sectionData.map((section) => (
              <div key={section.section} className="section-card">
                <h3>Section {section.section}</h3>
                <div className="section-stats">
                  <div className="stat">
                    <span className="stat-label">Total Students</span>
                    <span className="stat-value">{section.total_students}</span>
                  </div>
                  <div className="performance-breakdown">
                    <div className="perf-item high">
                      <span className="perf-label">High</span>
                      <span className="perf-value">{section.high_performers}</span>
                    </div>
                    <div className="perf-item medium">
                      <span className="perf-label">Medium</span>
                      <span className="perf-value">{section.medium_performers}</span>
                    </div>
                    <div className="perf-item low">
                      <span className="perf-label">Low</span>
                      <span className="perf-value">{section.low_performers}</span>
                    </div>
                  </div>
                </div>
                
                <div className="pie-chart-container">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={getPieChartData(section)}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={70}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {getPieChartData(section).map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="card">
            <h2 className="card-title">Filtered Analysis</h2>
            <div className="filters">
              <div className="filter-group">
                <label>Section</label>
                <select
                  className="form-control"
                  value={selectedSection}
                  onChange={(e) => setSelectedSection(e.target.value)}
                >
                  {sections.map((section) => (
                    <option key={section} value={section}>
                      Section {section}
                    </option>
                  ))}
                </select>
              </div>
              <div className="filter-group">
                <label>Metric</label>
                <select
                  className="form-control"
                  value={selectedMetric}
                  onChange={(e) => setSelectedMetric(e.target.value)}
                >
                  <option value="attendance">Attendance</option>
                  <option value="labs">Lab Performance</option>
                  <option value="mid">Mid Exams</option>
                  <option value="semester">Semester CGPA</option>
                  <option value="assignments">Assignments</option>
                </select>
              </div>
            </div>

            {filteredData && filteredData.data && filteredData.data.length > 0 && (
              <div className="filtered-results">
                <h3>Results for Section {filteredData.section} - {filteredData.metric}</h3>
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Student ID</th>
                        <th>Name</th>
                        <th>Score/Percentage</th>
                        <th>Performance Level</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredData.data.map((student) => (
                        <tr key={student.student_id}>
                          <td>{student.student_id}</td>
                          <td>{student.name}</td>
                          <td>
                            {student.avg_attendance || student.avg_lab || student.avg_mid || 
                             student.avg_cgpa || student.avg_assignment || 'N/A'}
                            {selectedMetric === 'semester' ? ' / 10' : '%'}
                          </td>
                          <td>
                            <span className={`badge badge-${student.performance_level}`}>
                              {student.performance_level.toUpperCase()}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Toppers */}
          <div className="card">
            <h2 className="card-title">Top Performers</h2>
            {toppers.length > 0 ? (
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Student ID</th>
                      <th>Name</th>
                      <th>Section</th>
                      <th>Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {toppers.map((topper, index) => (
                      <tr key={topper.student_id}>
                        <td>
                          <span className={`rank-badge rank-${index + 1}`}>
                            {index + 1}
                          </span>
                        </td>
                        <td>{topper.student_id}</td>
                        <td>{topper.name}</td>
                        <td>{topper.section}</td>
                        <td>{topper.score || topper.cgpa}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="no-data">No topper data available</p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;