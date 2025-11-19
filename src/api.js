import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

const api = axios.create({
  baseURL: API_URL + "/api",
  headers: { "Content-Type": "application/json" }
});

// Attach token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("pegaucho_token");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
export { API_URL };
