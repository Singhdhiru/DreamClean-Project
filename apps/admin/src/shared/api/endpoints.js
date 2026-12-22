import { API_BASE_URL } from "../constants";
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

// Enquiries (website contact form) API endpoints
export const enquiriesAPI = {
  getAll: () => apiClient.get("/enquiries"),
  updateStatus: (id, status) => apiClient.put(`/enquiries/${id}`, { status }),
  delete: (id) => apiClient.delete(`/enquiries/${id}`),
};

// ---- Website content (photos, services, legal pages) ----

/** URL of an image stored on the server. */
export const mediaUrl = (id) => (id ? `${API_BASE_URL}/media/${id}` : null);

// Photos are sent as the raw file, already resized by prepareImage().
const sendImage = (method, url, image, params = {}) =>
  apiClient.request({
    method,
    url,
    data: image.blob,
    headers: { "Content-Type": image.blob.type },
    params: { ...params, width: image.width, height: image.height },
    timeout: 60000,
  });

// Gallery photos
export const galleryAPI = {
  getAll: () => apiClient.get("/gallery/manage"),
  upload: (image, { caption = "", alt = "" } = {}) =>
    sendImage("post", "/gallery", image, { caption, alt }),
  update: (id, data) => apiClient.put(`/gallery/${id}`, data),
  reorder: (ids) => apiClient.put("/gallery/reorder", { ids }),
  delete: (id) => apiClient.delete(`/gallery/${id}`),
};

// Services shown on the website
export const servicesAPI = {
  getAll: () => apiClient.get("/services/manage"),
  create: (data) => apiClient.post("/services", data),
  update: (id, data) => apiClient.put(`/services/${id}`, data),
  uploadImage: (id, image) => sendImage("put", `/services/${id}/image`, image),
  removeImage: (id) => apiClient.delete(`/services/${id}/image`),
  reorder: (ids) => apiClient.put("/services/reorder", { ids }),
  delete: (id) => apiClient.delete(`/services/${id}`),
  importDefaults: () =>
    apiClient.post("/services/import-defaults", {}, { timeout: 60000 }),
};

// Editable website pages (Privacy Policy, Terms & Conditions)
export const pagesAPI = {
  // 404 means the website shows its original text.
  get: (slug) =>
    apiClient.get(`/pages/${slug}`, {
      validateStatus: (status) => status === 200 || status === 404,
    }),
  getDefault: (slug) => apiClient.get(`/pages/${slug}/default`),
  save: (slug, page) => apiClient.put(`/pages/${slug}`, page),
  reset: (slug) => apiClient.delete(`/pages/${slug}`),
};

// Editable parts of website pages ("our-story" on the About Us page)
export const sectionsAPI = {
  // 404 means the website shows its original text and photo.
  get: (slug) =>
    apiClient.get(`/sections/${slug}`, {
      validateStatus: (status) => status === 200 || status === 404,
    }),
  getDefault: (slug) => apiClient.get(`/sections/${slug}/default`),
  save: (slug, section) => apiClient.put(`/sections/${slug}`, section),
  uploadImage: (slug, image) =>
    sendImage("put", `/sections/${slug}/image`, image),
  removeImage: (slug) => apiClient.delete(`/sections/${slug}/image`),
  reset: (slug) => apiClient.delete(`/sections/${slug}`),
};
