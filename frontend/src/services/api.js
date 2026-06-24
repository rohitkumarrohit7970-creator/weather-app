import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor (for future auth, etc.)
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor to extract data and handle errors
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    let errorMessage = 'An unexpected error occurred';

    if (error.code === 'ECONNABORTED') {
      errorMessage = 'Request timed out. Please check your connection and try again.';
    } else if (error.code === 'ERR_NETWORK' || !error.response) {
      errorMessage = 'Network error. Please check your internet connection and try again.';
    } else if (error.response) {
      const { status, data } = error.response;
      
      if (status === 400) {
        errorMessage = data?.message || data?.error || 'Invalid request';
      } else if (status === 404) {
        errorMessage = data?.message || 'Resource not found';
      } else if (status === 500) {
        errorMessage = 'Server error. Please try again later.';
      } else {
        errorMessage = data?.message || error.message || 'Something went wrong';
      }
    } else if (error.message) {
      errorMessage = error.message;
    }

    console.error('API Error:', {
      message: errorMessage,
      originalError: error,
      code: error.code,
      status: error.response?.status
    });

    // Create a new error with the user-friendly message
    const userError = new Error(errorMessage);
    userError.originalError = error;
    userError.statusCode = error.response?.status;
    userError.code = error.code;

    return Promise.reject(userError);
  }
);

export const getCurrentWeather = (type, value) =>
  api.get('/weather/current', { params: { type, value } });

export const getForecast = (type, value) =>
  api.get('/weather/forecast', { params: { type, value } });

export const getCurrentWeatherByLocation = (lat, lon) =>
  api.get('/weather/current/location', { params: { lat, lon } });

export const createRecord = (data) =>
  api.post('/records', data);

export const getRecords = (params) =>
  api.get('/records', { params });

export const getRecordById = (id) =>
  api.get(`/records/${id}`);

export const updateRecord = (id, data) =>
  api.put(`/records/${id}`, data);

export const deleteRecord = (id) =>
  api.delete(`/records/${id}`);

export const exportCsv = (params) =>
  api.get('/export/csv', { params, responseType: 'blob' });

export const exportJson = (params) =>
  api.get('/export/json', { params, responseType: 'blob' });

export const validateLocation = (type, value) =>
  api.post('/validate/location', { type, value });

export const validateDateRange = (startDate, endDate) =>
  api.post('/validate/date-range', { startDate, endDate });

export const searchLocation = (query) =>
  api.post('/geo/search', { q: query });

export const reverseGeocode = (lat, lon) =>
  api.post('/geo/reverse', { lat, lon });

export default api;
