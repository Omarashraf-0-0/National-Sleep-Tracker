import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token and language to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    const language = localStorage.getItem('language') || 'en';
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Add language header for backend to use
    config.headers['Accept-Language'] = language;
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth APIs
export const register = async (userData) => {
  const response = await api.post('/auth/register', userData);
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);
  }
  return response.data.data.user;
};

export const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);
  }
  return response.data.data.user;
};

export const getMe = async () => {
  const response = await api.get('/auth/me');
  return response.data.data.user;
};

export const updateProfile = async (userData) => {
  const response = await api.patch('/auth/update', userData);
  return response.data.data.user;
};

// Sleep Log APIs
export const addSleepLog = async (logData) => {
  const response = await api.post('/sleep', logData);
  return response.data.data.sleepLog;
};

export const getSleepLogs = async (params = {}) => {
  const response = await api.get('/sleep', { params });
  return response.data.data.sleepLogs;
};

export const getSleepLog = async (id) => {
  const response = await api.get(`/sleep/${id}`);
  return response.data.data.sleepLog;
};

export const updateSleepLog = async (id, logData) => {
  const response = await api.patch(`/sleep/${id}`, logData);
  return response.data.data.sleepLog;
};

export const deleteSleepLog = async (id) => {
  const response = await api.delete(`/sleep/${id}`);
  return response.data;
};

export const getRecentLogs = async (days = 7) => {
  const response = await api.get(`/sleep/recent/${days}`);
  return response.data.data.sleepLogs;
};

// Stats APIs
export const getUserStats = async () => {
  const response = await api.get('/stats');
  return response.data.data;
};

export const getLeaderboard = async (type = 'total', limit = 10) => {
  const response = await api.get('/stats/leaderboard', { params: { type, limit } });
  return response.data.data.leaderboard;
};

export const getAnalytics = async (days = 30) => {
  const response = await api.get('/stats/analytics', { params: { days } });
  return response.data.data;
};

// Badge APIs
export const getAllBadges = async () => {
  const response = await api.get('/badges');
  return response.data.data.badges;
};

export const getUserBadges = async () => {
  const response = await api.get('/badges/earned');
  return response.data.data.badges;
};

export const initializeBadges = async () => {
  const response = await api.post('/badges/initialize');
  return response.data;
};

export default api;
