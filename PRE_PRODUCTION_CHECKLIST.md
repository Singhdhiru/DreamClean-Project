# Pre-Production Checklist: Removing Sensitive Information

This document outlines the steps required to remove sensitive information from the codebase before deploying to production.

## Environment Variables

- [ ] Replace MongoDB connection string in `packages/server/.env` with environment variable reference
   - Current: `MONGO_URI=mongodb+srv://dhirajsingh1224233_db_user:NysawuGir86jm@cluster0.clrcipt.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`
   - Production: Use environment variables from secure storage

- [ ] Replace JWT secret in `packages/server/.env` with a strong, randomly generated secret
   - Current: `JWT_SECRET=your_jwt_secret_here`
   - Production: Use environment variables from secure storage

## Contact Information

- [ ] Remove or replace hardcoded phone numbers in `packages/client/src/components/ContactUs.jsx` (lines 36-37)
   - Current: `+91 98765 43210` and `+91 87654 32109`
   - Production: Use environment variables or CMS-driven content

- [ ] Remove or replace hardcoded phone numbers in `packages/client/src/components/Footer.jsx` (lines 85-86)
   - Current: `+91 98765 43210` and `+91 87654 32109`
   - Production: Use environment variables or CMS-driven content

- [ ] Remove or replace hardcoded email addresses in `packages/client/src/components/ContactUs.jsx` (lines 49-50)
   - Current: `info@dreamcleaners.com` and `support@dreamcleaners.com`
   - Production: Use environment variables or CMS-driven content

- [ ] Remove or replace hardcoded email addresses in `packages/client/src/components/Footer.jsx` (lines 94-95)
   - Current: `info@dreamcleaners.com` and `support@dreamcleaners.com`
   - Production: Use environment variables or CMS-driven content

## Security Best Practices

- [ ] Ensure all API endpoints have proper authentication and authorization
- [ ] Verify that no sensitive data is being logged to the console
- [ ] Check for any hardcoded API keys or tokens in the codebase
- [ ] Implement rate limiting for API endpoints
- [ ] Set secure and SameSite cookies
- [ ] Enable CORS with appropriate restrictions

## Implementation Recommendations

### For Environment Variables

1. Create a `.env.example` file with placeholder values
2. Add `.env` to `.gitignore` (already done)
3. Document the required environment variables in README.md
4. Use a secure environment variable management system in production

### For Contact Information

1. Create a configuration file for contact information
2. Load contact information from environment variables or a CMS
3. Update components to use the configuration values instead of hardcoded values

## Final Verification

- [ ] Run a final search for sensitive patterns: API keys, passwords, tokens, etc.
- [ ] Verify that `.env` files are in `.gitignore`
- [ ] Ensure that no sensitive information is committed to the repository
