
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json"
  },
  timeout: 10000
});

// Automatically attach JWT to protected API requests
axiosInstance.interceptors.request.use(
    (config) => {
      const token = sessionStorage.getItem("accessToken");

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    },
    (error) => Promise.reject(error)
);

// Handle expired or invalid authentication
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        sessionStorage.removeItem("accessToken");
        sessionStorage.removeItem("authUser");
      }

      return Promise.reject(error);
    }
);

export default axiosInstance;
