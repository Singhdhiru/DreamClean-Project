# Production Deployment Guide

## Issue: Admin Dashboard Not Working in Production

### Problem
The admin dashboard works locally but fails in production because:
1. Vite proxy doesn't work in production builds
2. Client-side routing needs proper configuration
3. API calls need to point to the production backend

### Solution

## 1. Environment Variables Setup

### For Client App (Vercel)

Add these environment variables in your Vercel project settings:

```bash
# Required - Backend API URL
VITE_API_BASE_URL=https://dreamclean-project.onrender.com

# Optional - All other variables from .env.example
VITE_COMPANY_NAME=Dream Cleaners
VITE_COMPANY_LOCATION=Mumbai
# ... (copy all from .env.example)
```

**Important**: Make sure `VITE_API_BASE_URL` points to your actual backend server URL.

## 2. Vercel Configuration

The `apps/client/vercel.json` has been updated to:
- Proxy `/api/*` requests to your backend server
- Handle client-side routing for all other routes
- Add CORS headers for API requests

## 3. Backend Server Configuration

Ensure your backend server (Render.com) has:

### CORS Configuration
```javascript
// In apps/server/config/Cors.js
const corsOptions = {
  origin: [
    'http://localhost:5173',
    'https://your-client-app.vercel.app', // Add your Vercel URL
  ],
  credentials: true,
};
```

### Environment Variables on Render
```bash
NODE_ENV=production
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CORS_ORIGIN=https://your-client-app.vercel.app
```

## 4. Deployment Steps

### Step 1: Update Backend CORS
1. Go to your Render.com dashboard
2. Add your Vercel URL to CORS_ORIGIN environment variable
3. Redeploy the backend

### Step 2: Deploy Client to Vercel
1. Push the updated code to GitHub
2. Vercel will auto-deploy
3. Or manually deploy: `vercel --prod`

### Step 3: Set Environment Variables
1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add `VITE_API_BASE_URL` with your backend URL
3. Redeploy the client

## 5. Testing in Production

### Test Admin Login
1. Go to `https://your-app.vercel.app/admin/login`
2. Login with credentials:
   - Email: `admin@heirmaids.com`
   - Password: `HeirMaids@2024`
3. Should redirect to `/admin/dashboard`

### Test API Calls
Open browser console and check:
- Network tab should show API calls to your backend
- No CORS errors
- Successful authentication

## 6. Common Issues & Solutions

### Issue 1: 404 on Admin Routes
**Solution**: Ensure `vercel.json` has the rewrite rule for `/(.*)`

### Issue 2: API Calls Failing
**Solution**: 
- Check `VITE_API_BASE_URL` is set correctly
- Verify backend CORS allows your Vercel domain
- Check backend is running on Render

### Issue 3: CORS Errors
**Solution**:
- Add your Vercel URL to backend CORS_ORIGIN
- Ensure backend has proper CORS headers
- Check vercel.json has CORS headers for /api routes

### Issue 4: Authentication Not Persisting
**Solution**:
- Check localStorage is working (not blocked)
- Verify JWT token is being sent in headers
- Check token expiration time

## 7. Verification Checklist

- [ ] Backend is deployed and running on Render
- [ ] Backend CORS includes Vercel URL
- [ ] Client has VITE_API_BASE_URL environment variable
- [ ] vercel.json has API proxy configuration
- [ ] Can access `/admin/login` in production
- [ ] Can login successfully
- [ ] Dashboard loads after login
- [ ] API calls work (check Network tab)
- [ ] Socket.IO connections work
- [ ] Notifications appear for new bookings/maids

## 8. URLs to Configure

Replace these with your actual URLs:

### Backend (Render.com)
```
https://dreamclean-project.onrender.com
```

### Frontend (Vercel)
```
https://your-app.vercel.app
```

### Update in:
1. `apps/client/vercel.json` - API proxy destination
2. Vercel Environment Variables - `VITE_API_BASE_URL`
3. Render Environment Variables - `CORS_ORIGIN`
4. `apps/server/config/Cors.js` - Allowed origins

## 9. Quick Fix Commands

### Redeploy Backend (Render)
```bash
# Trigger redeploy from Render dashboard
# Or push to main branch if auto-deploy is enabled
```

### Redeploy Frontend (Vercel)
```bash
# From project root
cd apps/client
vercel --prod

# Or push to main branch for auto-deploy
```

### Check Environment Variables
```bash
# Vercel
vercel env ls

# Render
# Check in dashboard → Environment tab
```

## 10. Monitoring

### Check Backend Health
```bash
curl https://dreamclean-project.onrender.com/api/health
```

### Check Frontend Build
```bash
# In Vercel dashboard, check build logs
# Look for successful build and deployment
```

### Check API Connectivity
```bash
# From browser console on your Vercel app
fetch('https://dreamclean-project.onrender.com/api/health')
  .then(r => r.json())
  .then(console.log)
```

## Support

If issues persist:
1. Check Vercel deployment logs
2. Check Render application logs
3. Check browser console for errors
4. Verify all environment variables are set
5. Test API endpoints directly with Postman
