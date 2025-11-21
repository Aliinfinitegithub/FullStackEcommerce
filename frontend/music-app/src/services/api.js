import axios from "axios";

const API = axios.create({
  baseURL: "http://aliraza092-001-site1.ltempurl.com/api", // backend URL
  timeout: 5000,
});

// Attach JWT token to headers (from sessionStorage)
API.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("token"); // JWT stored after login
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      alert("Network error. Backend might be offline.");
    } else if (error.response.status === 401) {
      // Unauthorized → clear session and redirect
      sessionStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default API;
