import axios from "./axiosConfig";

// ✅ Auth service for managing authentication-related API calls
const authService = {
  // 🔹 Login user
  login: async (email, password) => {
    const response = await axios.post("/auth/login", { email, password });
    return response.data; // expects { token, user }
  },

  // 🔹 Register user
  register: async (userData) => {
    const response = await axios.post("/auth/register", userData);
    return response.data;
  },

  // 🔹 Forgot password (send reset link)
  forgotPassword: async (email) => {
    const response = await axios.post("/auth/forgot-password", { email });
    return response.data;
  },

  // 🔹 Reset password with token
  resetPassword: async (token, newPassword) => {
    const response = await axios.post("/auth/reset-password", { token, newPassword });
    return response.data;
  },

  // 🔹 Logout (clear local storage)
  logout: () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
  },

  // 🔹 Get current user info (requires token)
  getCurrentUser: async () => {
    const response = await axios.get("/auth/me");
    return response.data;
  },

  // 🔹 Update profile (requires token)
  updateProfile: async (userData) => {
    const response = await axios.put("/auth/profile", userData);
    return response.data;
  },
};

export default authService;
