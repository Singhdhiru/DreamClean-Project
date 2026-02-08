import axios from "axios";

import { API_BASE_URL, STORAGE_KEYS } from "../constants";
import { isTokenExpired } from "../utils";

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(STORAGE_KEYS.ADMIN_TOKEN);
    
    // Check if token exists and is not expired
    if (token) {
      if (isTokenExpired(token)) {
        // Remove expired token
        localStorage.removeItem(STORAGE_KEYS.ADMIN_TOKEN);
        
        // Redirect to login if on admin page
        if (window.location.pathname.startsWith('/admin') && 
            window.location.pathname !== '/admin/login') {
          window.location.href = "/admin/login";
        }
        
        // Reject the request
        return Promise.reject(new Error('Token expired'));
      }
      
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401 Unauthorized errors (expired or invalid token)
    if (error.response?.status === 401) {
      // Clear expired or invalid token
      localStorage.removeItem(STORAGE_KEYS.ADMIN_TOKEN);
      
      // Only redirect if we're on an admin page
      if (window.location.pathname.startsWith('/admin') && 
          window.location.pathname !== '/admin/login') {
        window.location.href = "/admin/login";
      }
    }
    
    return Promise.reject(error);
  }
);

export default apiClient;
