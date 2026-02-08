// Theme utilities
export const getStoredTheme = () => {
  return localStorage.getItem("theme");
};

export const setStoredTheme = (theme) => {
  localStorage.setItem("theme", theme);
};

export const getSystemTheme = () => {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

// Token utilities
export const getStoredToken = (key = "adminToken") => {
  return localStorage.getItem(key);
};

export const setStoredToken = (token, key = "adminToken") => {
  localStorage.setItem(key, token);
};

export const removeStoredToken = (key = "adminToken") => {
  localStorage.removeItem(key);
};

// Date utilities
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};

// Validation utilities
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Navigation utilities
export const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

// Class name utilities
export const cn = (...classes) => {
  return classes.filter(Boolean).join(" ");
};
