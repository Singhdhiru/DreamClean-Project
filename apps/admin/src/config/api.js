// API Configuration
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

const API_BASE_URL = BASE_URL.replace(/\/$/, "").endsWith("/api")
  ? BASE_URL.replace(/\/$/, "")
  : `${BASE_URL.replace(/\/$/, "")}/api`;

export const API_ENDPOINTS = {
  base: API_BASE_URL,
  maids: `${API_BASE_URL}/maids`,
  bookings: `${API_BASE_URL}/bookings`,
  clients: `${API_BASE_URL}/clients`,
};

// Common headers for API requests
export const API_HEADERS = {
  "Content-Type": "application/json",
};

// Common fetch configuration
export const fetchConfig = {
  headers: API_HEADERS,
  mode: "cors",
};

export default API_BASE_URL;
