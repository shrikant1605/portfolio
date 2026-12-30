import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080',
  withCredentials: true,
  timeout: 120000, // 2 minutes — accounts for Render free tier cold start
});

// Unwrap the ApiResponse envelope so callers get res.data = actual payload
api.interceptors.response.use(
  (response) => {
    // Backend returns { success, message, data } — unwrap to the inner data
    if (response.data && typeof response.data === 'object' && 'data' in response.data) {
      response.data = response.data.data;
    }
    return response;
  },
  (error) => Promise.reject(error)
);

export default api;
