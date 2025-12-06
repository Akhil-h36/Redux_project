import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000/api";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});


axiosInstance.interceptors.request.use(
  (config) => {
    
    const token = localStorage.getItem("access");
    if (token && !config.url.includes('/admin/')) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    
    const adminToken = localStorage.getItem("admin_access");
    if (adminToken && config.url.includes('/admin/')) {
      config.headers.Authorization = `Bearer ${adminToken}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const isAdminRoute = originalRequest.url.includes('/admin/');
        const refreshToken = isAdminRoute
          ? localStorage.getItem('admin_refresh')
          : localStorage.getItem('refresh');
        
        if (!refreshToken) {
          throw new Error('No refresh token');
        }
        
        const response = await axios.post(`${BASE_URL}/auth/refresh/`, {
          refresh: refreshToken,
        });
        
        if (isAdminRoute) {
          localStorage.setItem('admin_access', response.data.access);
          originalRequest.headers.Authorization = `Bearer ${response.data.access}`;
        } else {
          localStorage.setItem('access', response.data.access);
          originalRequest.headers.Authorization = `Bearer ${response.data.access}`;
        }
        
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        // Clear tokens on refresh failure
        if (originalRequest.url.includes('/admin/')) {
          localStorage.removeItem('admin_access');
          localStorage.removeItem('admin_refresh');
          localStorage.removeItem('admin_user');
          window.location.href = '/admin/login';
        } else {
          localStorage.clear();
          window.location.href = '/';
        }
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);

export default axiosInstance;