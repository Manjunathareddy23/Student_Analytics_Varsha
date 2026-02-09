import api from './api';

const analyticsService = {
  getSectionPerformance: async () => {
    const response = await api.get(
      '/analytics/dashboard/sections/'
    );
    return response.data;
  },

  getFilteredDashboard: async (
    section,
    metric
  ) => {
    const response = await api.get(
      `/analytics/dashboard/filtered/?section=${section}&metric=${metric}`
    );
    return response.data;
  },

  getToppers: async (params = {}) => {
    const queryParams =
      new URLSearchParams(params);

    const response = await api.get(
      `/analytics/toppers/?${queryParams}`
    );
    return response.data;
  },

  getStudentAnalysis: async (
    studentId
  ) => {
    const response = await api.get(
      `/analytics/student/${studentId}/analysis/`
    );
    return response.data;
  },

  getRiskAssessment: async (
    filters = {}
  ) => {
    const params =
      new URLSearchParams(filters);

    const response = await api.get(
      `/analytics/risk-assessment/?${params}`
    );
    return response.data;
  },
};

export default analyticsService;
