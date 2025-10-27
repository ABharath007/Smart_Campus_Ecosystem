import axios from "axios";

// 🌐 Base URL: from .env or default localhost backend
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

// Create a reusable axios instance
const instance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 seconds
  // Don't set Content-Type here - let axios set it automatically based on data type
});

// ✅ Auth context (optional global React context)
let authContext = null;

/**
 * Allows setting global auth context (React useAuth, etc.)
 * Example: setAuthContext({ token, logout })
 */
export const setAuthContext = (context) => {
  authContext = context;
};

// 🟢 REQUEST INTERCEPTOR
instance.interceptors.request.use(
  (config) => {
    const token = authContext?.token || localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Set Content-Type for non-FormData requests
    if (!(config.data instanceof FormData)) {
      config.headers['Content-Type'] = 'application/json';
    }
    
    return config;
  },
  (error) => Promise.reject(error)
);

// 🔴 RESPONSE INTERCEPTOR
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response } = error;

    // Handle Unauthorized (401)
    if (response?.status === 401) {
      console.warn("Session expired or unauthorized. Redirecting to login...");

      // Use AuthContext logout if available
      if (authContext?.logout) {
        authContext.logout();
      } else {
        localStorage.removeItem("authToken");
        localStorage.removeItem("user");
      }

      // Prevent infinite redirect loops
      if (!window.location.pathname.includes("/login")) {
        window.location.replace("/login");
      }
    }

    // Handle Network or Server errors
    if (!response) {
      console.error("Network error: Backend not reachable.");
      alert("Backend server not reachable. Please check your connection or server status.");
    }

    return Promise.reject(error);
  }
);

export default instance;
