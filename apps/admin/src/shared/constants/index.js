// API Constants
const configuredApiBaseUrl = import.meta.env.VITE_API_BASE_URL || "/api";
const normalizedApiBaseUrl = configuredApiBaseUrl.replace(/\/$/, "");
export const API_BASE_URL = normalizedApiBaseUrl.endsWith("/api")
  ? normalizedApiBaseUrl
  : `${normalizedApiBaseUrl}/api`;
export const ADMIN_API_BASE_URL = "/api/admin";

// Route Constants
export const ROUTES = {
  // Main App Routes
  HOME: "/",
  ABOUT: "/about",
  CONTACT: "/contact",
  FAQ: "/faq",
  REGISTER_MAID: "/register-maid",

  ADMIN: {
    LOGIN: "/login",
    DASHBOARD: "/dashboard",
  },
};

// Theme Constants
export const THEMES = {
  LIGHT: "light",
  DARK: "dark",
};

// Local Storage Keys
export const STORAGE_KEYS = {
  THEME: "theme",
  ADMIN_TOKEN: "adminToken",
};

// Admin Credentials (Environment-based)
export const ADMIN_CREDENTIALS = {
  EMAIL: "admin@heirmaids.com",
  PASSWORD: "HeirMaids@2024",
};
