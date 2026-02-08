import apiClient from "./client";

// Admin API endpoints
export const adminAPI = {
  login: (credentials) => apiClient.post("/admin/login", credentials),
  register: (credentials) => apiClient.post("/admin/register", credentials),
  verify: () => apiClient.get("/admin/verify"),
  profile: () => apiClient.get("/admin/profile"),
};

// Maids API endpoints
export const maidsAPI = {
  getAll: () => apiClient.get("/maids"),
  create: (maidData) => apiClient.post("/maids", maidData),
  update: (id, maidData) => apiClient.put(`/maids/${id}`, maidData),
  delete: (id) => apiClient.delete(`/maids/${id}`),
};

// Bookings API endpoints
export const bookingsAPI = {
  getAll: () => apiClient.get("/bookings"),
  create: (bookingData) => apiClient.post("/bookings", bookingData),
  update: (id, bookingData) => apiClient.put(`/bookings/${id}`, bookingData),
  delete: (id) => apiClient.delete(`/bookings/${id}`),
};
