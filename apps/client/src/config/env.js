/**
 * Environment Configuration
 *
 * This file centralizes all environment variable access and provides
 * default values for the application configuration.
 */

import { getLocalities, getAvailableServices } from './location.js'

const config = {
   // API Configuration
   api: {
      baseUrl: (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000').replace(/\/api\/?$/, ''),
   },

   // Company Information
   company: {
      name: import.meta.env.VITE_COMPANY_NAME || 'Dream Cleaners',
      tagline:
         import.meta.env.VITE_COMPANY_TAGLINE || 'Professional Maid Agency',
      location: import.meta.env.VITE_COMPANY_LOCATION || 'Mumbai',
      description:
         import.meta.env.VITE_COMPANY_DESCRIPTION ||
         'Experience premium housekeeping services with certified professionals.',
   },

   // Contact Information
   contact: {
      phone: {
         primary:
            import.meta.env.VITE_CONTACT_PHONE_PRIMARY || '+91 88791 84339',
         secondary:
            import.meta.env.VITE_CONTACT_PHONE_SECONDARY || '+91 98676 27730',
      },
      email: {
         info: 'trilokzha456@gmail.com',
         support: 'Mumbai@gmail.com',
      },
      address: {
         line1: 'Chawl No.43, Lalji, Galli Road',
         line2: 'near Gazdhar Bandh Road, Santacruz (West)',
         city: 'Mumbai',
         state: 'Maharashtra',
         postalCode: '400054',
         country: 'India',
      },

      social: {
         facebook:
            import.meta.env.VITE_SOCIAL_FACEBOOK ||
            'https://facebook.com/dhirajsingh730',
         twitter:
            import.meta.env.VITE_SOCIAL_TWITTER ||
            'https://www.instagram.com/dreamcoleanindia?igsh=YzljYTk1ODg3Zg==',
         instagram:
            import.meta.env.VITE_SOCIAL_INSTAGRAM ||
            'https://www.instagram.com/dreamcoleanindia/?igsh=YzljYTk1ODg3Zg%3D%3D',
      },
      hours: {
         weekdays: import.meta.env.VITE_HOURS_WEEKDAYS || '9:00 AM - 8:00 PM',
         saturday: import.meta.env.VITE_HOURS_SATURDAY || '9:00 AM - 6:00 PM',
         sunday: import.meta.env.VITE_HOURS_SUNDAY || '10:00 AM - 4:00 PM',
      },
   },

   // Services Configuration
   services: {
      localities: getLocalities(),
      availableServices: getAvailableServices(),
      timings: (import.meta.env.VITE_SERVICE_TIMINGS || '8,10,12').split(','),
   },

   // Pricing Configuration
   pricing: {
      8: (import.meta.env.VITE_PRICING_8_HOURS || '8000,10000,12000,15000')
         .split(',')
         .map((price) => ({
            value: parseInt(price),
            label: `₹${parseInt(price).toLocaleString()}`,
         })),
      10: (import.meta.env.VITE_PRICING_10_HOURS || '12000,15000,18000,20000')
         .split(',')
         .map((price) => ({
            value: parseInt(price),
            label: `₹${parseInt(price).toLocaleString()}`,
         })),
      12: (import.meta.env.VITE_PRICING_12_HOURS || '15000,18000,22000,25000')
         .split(',')
         .map((price) => ({
            value: parseInt(price),
            label: `₹${parseInt(price).toLocaleString()}`,
         })),
   },

   // Theme Configuration
   theme: {
      default: import.meta.env.VITE_DEFAULT_THEME || 'light',
      enableDarkMode: import.meta.env.VITE_ENABLE_DARK_MODE === 'true',
   },

   // Features Toggle
   features: {
      enableBooking: import.meta.env.VITE_ENABLE_BOOKING !== 'false',
      enableRegistration: import.meta.env.VITE_ENABLE_REGISTRATION !== 'false',
      enableChat: import.meta.env.VITE_ENABLE_CHAT === 'true',
   },

   // Validation patterns
   validation: {
      phone: /^\d{10}$/,
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      aadhar: /^\d{12}$/,
      pincode: /^\d{6}$/,
   },
}

export default config
