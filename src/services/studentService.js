import api from './api';

const studentService = {
  addStudent: async (studentData) => {
    const response = await api.post(
      '/students/add/',
      studentData
    );
    return response.data;
  },

  listStudents: async (filters = {}) => {
    const params =
      new URLSearchParams(filters);

    const response = await api.get(
      `/students/list/?${params}`
    );

    return response.data;
  },

  getStudent: async (studentId) => {
    const response = await api.get(
      `/students/${studentId}/`
    );
    return response.data;
  },

  updateStudent: async (
    studentId,
    data
  ) => {
    const response = await api.put(
      `/students/${studentId}/update/`,
      data
    );
    return response.data;
  },

  deleteStudent: async (studentId) => {
    const response = await api.delete(
      `/students/${studentId}/delete/`
    );
    return response.data;
  },

  getSections: async () => {
    const response = await api.get(
      '/students/meta/sections/'
    );
    return response.data;
  },

  getBranches: async () => {
    const response = await api.get(
      '/students/meta/branches/'
    );
    return response.data;
  },
};

export default studentService;
