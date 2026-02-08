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

// Check if JWT token is expired
export const isTokenExpired = (token) => {
  if (!token) return true;
  
  try {
    // JWT tokens have 3 parts separated by dots
    const parts = token.split(".");
    if (parts.length !== 3) return true;
    
    // Decode the payload (second part)
    const payload = JSON.parse(atob(parts[1]));
    
    // Check if token has expiration
    if (!payload.exp) return false;
    
    // Check if token is expired (exp is in seconds, Date.now() is in milliseconds)
    return payload.exp * 1000 < Date.now();
  } catch (error) {
    console.error("Error checking token expiration:", error);
    return true;
  }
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
