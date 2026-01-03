// API Configuration
const API_BASE_URL =
   import.meta.env.VITE_API_BASE_URL ||
   'https://dreamclean-project.onrender.com'

export const API_ENDPOINTS = {
   base: API_BASE_URL,
   maids: `${API_BASE_URL}/api/maids`,
   bookings: `${API_BASE_URL}/api/bookings`,
   clients: `${API_BASE_URL}/api/clients`,
}

// Common headers for API requests
export const API_HEADERS = {
   'Content-Type': 'application/json',
}

// Common fetch configuration
export const fetchConfig = {
   headers: API_HEADERS,
   mode: 'cors',
}

export default API_BASE_URL
