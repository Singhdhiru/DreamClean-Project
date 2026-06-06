const DEFAULT_ADMIN_URL = "http://localhost:5174/login";

export const getAdminUrl = () => {
  const configuredUrl = import.meta.env.VITE_ADMIN_URL || DEFAULT_ADMIN_URL;

  return configuredUrl
    .replace(/\/admin\/login\/?$/, "/login")
    .replace(/\/admin\/dashboard\/?$/, "/dashboard");
};

export const ADMIN_URL = getAdminUrl();
