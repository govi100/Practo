import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const doctorAPI = {
  searchDoctors: async (params) => {
    try {
      const response = await api.get('/doctors/search', { params });
      return response.data;
    } catch (error) {
      console.error('Search doctors error:', error);
      throw error;
    }
  },

  getFilters: async (params = {}) => {
    try {
      const response = await api.get('/doctors/filters', { params });
      return response.data;
    } catch (error) {
      console.error('Get filters error:', error);
      throw error;
    }
  },

  getDoctorById: async (id) => {
    try {
      const response = await api.get(`/doctors/${id}`);
      return response.data;
    } catch (error) {
      console.error('Get doctor error:', error);
      throw error;
    }
  },


  getAllDoctors: async (params = {}) => {
    try {
      const response = await api.get('/doctors', { params });
      return response.data;
    } catch (error) {
      console.error('Get all doctors error:', error);
      throw error;
    }
  }
};