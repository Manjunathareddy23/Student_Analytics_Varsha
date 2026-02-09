import api from './api';

const recordService = {
  // Lab Records
  addLabRecord: async (data) => {
    const response = await api.post(
      '/records/lab/add/',
      data
    );
    return response.data;
  },

  getLabRecords: async (studentId) => {
    const response = await api.get(
      `/records/lab/${studentId}/`
    );
    return response.data;
  },

  // Attendance Records
  addAttendanceRecord: async (data) => {
    const response = await api.post(
      '/records/attendance/add/',
      data
    );
    return response.data;
  },

  getAttendanceRecords: async (
    studentId
  ) => {
    const response = await api.get(
      `/records/attendance/${studentId}/`
    );
    return response.data;
  },

  // Mid Exams
  addMidExam: async (data) => {
    const response = await api.post(
      '/records/mid/add/',
      data
    );
    return response.data;
  },

  getMidExams: async (studentId) => {
    const response = await api.get(
      `/records/mid/${studentId}/`
    );
    return response.data;
  },

  // Assignments
  addAssignment: async (data) => {
    const response = await api.post(
      '/records/assignment/add/',
      data
    );
    return response.data;
  },

  getAssignments: async (
    studentId
  ) => {
    const response = await api.get(
      `/records/assignment/${studentId}/`
    );
    return response.data;
  },

  // Semester Records
  addSemesterRecord: async (data) => {
    const response = await api.post(
      '/records/semester/add/',
      data
    );
    return response.data;
  },

  getSemesterRecords: async (
    studentId
  ) => {
    const response = await api.get(
      `/records/semester/${studentId}/`
    );
    return response.data;
  },
};

export default recordService;
