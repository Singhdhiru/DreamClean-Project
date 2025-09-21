# Environment Variables Configuration

This document explains how to configure the frontend application using environment variables.

## Overview

The frontend application now uses a centralized environment configuration system that allows you to customize all hardcoded data through environment variables. This makes the application more flexible and easier to deploy across different environments.

## Configuration Files

### 1. Environment Files

- `.env` - Main environment file (should not be committed to version control)
- `.env.example` - Template file showing all available variables

### 2. Configuration Files

- `src/config/env.js` - Centralized configuration that reads environment variables
- `src/data/servicesData.js` - Services and FAQ data configuration
- `src/utils/contactInfo.js` - Contact information utility (updated to use env config)

## Available Environment Variables

### API Configuration

```bash
VITE_API_BASE_URL=https://your-api-url.com
```

### Company Information

```bash
VITE_COMPANY_NAME=Your Company Name
VITE_COMPANY_TAGLINE=Your Company Tagline
VITE_COMPANY_LOCATION=Your City
VITE_COMPANY_DESCRIPTION=Your company description
```

### Contact Information

```bash
VITE_CONTACT_PHONE_PRIMARY=+91 12345 67890
VITE_CONTACT_PHONE_SECONDARY=+91 98765 43210
VITE_CONTACT_EMAIL_INFO=info@yourcompany.com
VITE_CONTACT_EMAIL_SUPPORT=support@yourcompany.com
```

### Address Information

```bash
VITE_CONTACT_ADDRESS_LINE1=123 Your Street
VITE_CONTACT_ADDRESS_LINE2=Suite 456
VITE_CONTACT_ADDRESS_CITY=Your City
VITE_CONTACT_ADDRESS_STATE=Your State
VITE_CONTACT_ADDRESS_POSTAL_CODE=123456
VITE_CONTACT_ADDRESS_COUNTRY=Your Country
```

### Social Media Links

```bash
VITE_SOCIAL_FACEBOOK=https://facebook.com/yourcompany
VITE_SOCIAL_TWITTER=https://twitter.com/yourcompany
VITE_SOCIAL_INSTAGRAM=https://instagram.com/yourcompany
```

### Business Hours

```bash
VITE_HOURS_WEEKDAYS=9:00 AM - 8:00 PM
VITE_HOURS_SATURDAY=9:00 AM - 6:00 PM
VITE_HOURS_SUNDAY=10:00 AM - 4:00 PM
```

### Service Configuration

```bash
# Comma-separated list of service areas
VITE_SERVICE_LOCALITIES=Area1,Area2,Area3,Area4

# Comma-separated list of available services
VITE_AVAILABLE_SERVICES=Service1,Service2,Service3

# Comma-separated list of service timings
VITE_SERVICE_TIMINGS=8,10,12
```

### Pricing Configuration

```bash
# Comma-separated pricing for different hour packages
VITE_PRICING_8_HOURS=8000,10000,12000,15000
VITE_PRICING_10_HOURS=12000,15000,18000,20000
VITE_PRICING_12_HOURS=15000,18000,22000,25000
```

### Theme Configuration

```bash
VITE_DEFAULT_THEME=light
VITE_ENABLE_DARK_MODE=true
```

### Feature Toggles

```bash
VITE_ENABLE_BOOKING=true
VITE_ENABLE_REGISTRATION=true
VITE_ENABLE_CHAT=false
```

## How to Use

### 1. Initial Setup

1. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

2. Edit the `.env` file with your specific values:
   ```bash
   nano .env  # or use your preferred editor
   ```

### 2. Development

- The application will automatically use the values from your `.env` file
- Changes to environment variables require a restart of the development server
- Use `bun run dev` to start the development server

### 3. Production Deployment

- Set environment variables in your deployment platform
- Most platforms allow setting environment variables through their dashboard
- Ensure all `VITE_` prefixed variables are set for the build process

## Component Updates

The following components have been updated to use environment variables:

### BookNowModal.jsx

- Services list from `VITE_AVAILABLE_SERVICES`
- Localities from `VITE_SERVICE_LOCALITIES`
- Timings from `VITE_SERVICE_TIMINGS`
- Pricing from `VITE_PRICING_*` variables
- API URL from `VITE_API_BASE_URL`
- Company location from `VITE_COMPANY_LOCATION`

### RegisterMaid.jsx

- Localities from `VITE_SERVICE_LOCALITIES`
- Validation patterns from centralized config
- API URL from `VITE_API_BASE_URL`

### HeroSection.jsx

- Company name from `VITE_COMPANY_NAME`
- Company tagline from `VITE_COMPANY_TAGLINE`
- Company location from `VITE_COMPANY_LOCATION`
- Company description from `VITE_COMPANY_DESCRIPTION`

### Services.jsx

- Services data from `src/data/servicesData.js`
- Uses centralized configuration

### FAQ.jsx

- FAQ data from `src/data/servicesData.js`
- Dynamic content based on company location

### ContactInfo Utility

- All contact information from environment variables
- Centralized through `src/config/env.js`

## Benefits

1. **Easy Customization**: Change company details, services, and pricing without code changes
2. **Environment-Specific**: Different configurations for development, staging, and production
3. **Centralized Management**: All configuration in one place
4. **Type Safety**: Centralized config provides consistent data types
5. **Default Fallbacks**: Graceful fallbacks if environment variables are not set

## Validation Patterns

The system includes built-in validation patterns:

- Phone: 10-digit numbers
- Email: Standard email format
- Aadhar: 12-digit numbers
- Pincode: 6-digit numbers

## Troubleshooting

### Common Issues

1. **Environment variables not loading**
   - Ensure variables start with `VITE_` prefix
   - Restart development server after changes
   - Check `.env` file is in the root of the client package

2. **Default values being used**
   - Verify environment variable names are correct
   - Check for typos in variable names
   - Ensure values are not empty

3. **Build issues**
   - Ensure all required environment variables are set in production
   - Check deployment platform environment variable settings

### Debug Mode

Add this to your `.env` for debugging:

```bash
VITE_DEBUG_CONFIG=true
```

This will log the configuration on application startup.

## Migration Guide

If you're migrating from hardcoded values:

1. Set up your `.env` file with current values
2. Test all functionality to ensure nothing is broken
3. Gradually customize values as needed
4. Deploy with new environment configuration

## Security Notes

- Never commit `.env` files to version control
- Use different values for different environments
- Keep sensitive information in secure environment variable management systems
- Regularly review and rotate sensitive values like API keys
