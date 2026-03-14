import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT token to every request automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Redirect to login on 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

// ── Auth ──────────────────────────────────────────────
export const login = (credentials) => api.post("/auth/login", credentials);

// ── Visitors ──────────────────────────────────────────
export const getAllVisitors = () => api.get("/visitors");
export const getVisitorById = (id) => api.get(`/visitors/${id}`);
export const checkInVisitor = (data) => api.post("/visitors/checkin", data);
export const checkOutVisitor = (id) => api.put(`/visitors/checkout/${id}`);
export const updateVisitor = (id, data) => api.put(`/visitors/${id}`, data);
export const deleteVisitor = (id) => api.delete(`/visitors/${id}`);
export const getVisitorsByStatus = (status) => api.get(`/visitors/status/${status}`);
export const searchVisitors = (name) => api.get(`/visitors/search?name=${name}`);

export default api;