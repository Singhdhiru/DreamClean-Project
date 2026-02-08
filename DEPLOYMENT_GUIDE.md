# Deployment Guide for Dream Clean Project

## Your Production URLs

- **Client (Main Website)**: https://dreamcleanindia.com/
- **Admin Dashboard**: https://dream-clean-project-admin.vercel.app/
- **Backend Server**: https://dreamclean-project.onrender.com

## Setup Instructions

### 1. Backend Server (Render.com)

#### Environment Variables to Set:

```bash
NODE_ENV=production
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

# CORS - Allow both client and admin URLs
CORS_ORIGIN=https://dreamcleanindia.com,https://dream-clean-project-admin.vercel.app,http://localhost:5173,http://localhost:5174

# Admin Credentials
ADMIN_CREDENTIALS_EMAIL=admin@heirmaids.com
ADMIN_CREDENTIALS_PASSWORD=HeirMaids@2024
ADMIN_ROLE=super-admin
ADMIN_ID=admin-123
```

#### Steps:
1. Go to [Render Dashboard](https://render.com/dashboard)
2. Select your backend service: `dreamclean-project`
3. Go to **Environment** tab
4. Update `CORS_ORIGIN` with the value above
5. Click **Save Changes** (will auto-redeploy)

---

### 2. Client App (dreamcleanindia.com)

#### Environment Variables to Set in Vercel:

```bash
# Required - Backend API URL
VITE_API_BASE_URL=https://dreamclean-project.onrender.com

# Company Information
VITE_COMPANY_NAME=Dream Cleaners
VITE_COMPANY_TAGLINE=Professional Maid Agency
VITE_COMPANY_LOCATION=Mumbai

# Contact Information
VITE_CONTACT_PHONE_PRIMARY=+91 98765 43210
VITE_CONTACT_EMAIL_INFO=info@dreamcleaners.com

# Service Configuration
VITE_SERVICE_LOCALITIES=Andheri West,Andheri East,Bandra,Borivali,Dadar,Goregaon,Juhu,Kandivali,Malad,Powai,Vile Parle
VITE_AVAILABLE_SERVICES=Full-Time Maid,Part-Time Maid,Cook,Babysitter,Elderly Care,Japa Maid

# Copy all other variables from apps/client/.env.example
```

#### Steps:
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your client project (dreamcleanindia.com)
3. Go to **Settings** → **Environment Variables**
4. Add `VITE_API_BASE_URL=https://dreamclean-project.onrender.com`
5. Add all other variables from `.env.example`
6. Go to **Deployments** → Click **Redeploy** on latest deployment

---

### 3. Admin App (dream-clean-project-admin.vercel.app)

#### Environment Variables to Set in Vercel:

```bash
# Required - Backend API URL
VITE_API_BASE_URL=https://dreamclean-project.onrender.com

# Optional - Client URL for navigation
VITE_CLIENT_URL=https://dreamcleanindia.com
```

#### Steps:
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your admin project (dream-clean-project-admin)
3. Go to **Settings** → **Environment Variables**
4. Add `VITE_API_BASE_URL=https://dreamclean-project.onrender.com`
5. Add `VITE_CLIENT_URL=https://dreamcleanindia.com`
6. Go to **Deployments** → Click **Redeploy** on latest deployment

---

## Testing After Deployment

### Test 1: Client Website
1. Go to https://dreamcleanindia.com/
2. Should load the main website
3. Try registering as a maid
4. Check if form submission works

### Test 2: Admin Dashboard
1. Go to https://dream-clean-project-admin.vercel.app/login
2. Login with:
   - Email: `admin@heirmaids.com`
   - Password: `HeirMaids@2024`
3. Should redirect to dashboard
4. Check if stats load
5. Check if bookings and maids lists load

### Test 3: API Connectivity
Open browser console on admin dashboard and run:
```javascript
fetch('https://dreamclean-project.onrender.com/api/admin/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'admin@heirmaids.com',
    password: 'HeirMaids@2024'
  })
}).then(r => r.json()).then(console.log)
```

Should return: `{ success: true, token: "...", admin: {...} }`

---

## Troubleshooting

### Issue 1: Admin Login Not Working

**Symptoms**: 
- Can't access `/login` route
- 404 error on admin pages

**Solution**:
1. Check `apps/admin/vercel.json` has proper rewrites
2. Redeploy admin app
3. Clear browser cache

### Issue 2: API Calls Failing

**Symptoms**:
- Network errors in console
- "Failed to fetch" errors
- CORS errors

**Solution**:
1. Verify `VITE_API_BASE_URL` is set in Vercel
2. Check backend CORS includes your URLs
3. Test API directly with curl:
```bash
curl https://dreamclean-project.onrender.com/api/health
```

### Issue 3: CORS Errors

**Symptoms**:
- "Access-Control-Allow-Origin" errors
- "CORS policy" errors in console

**Solution**:
1. Update backend `CORS_ORIGIN` on Render:
```
CORS_ORIGIN=https://dreamcleanindia.com,https://dream-clean-project-admin.vercel.app
```
2. Redeploy backend
3. Clear browser cache

### Issue 4: Socket.IO Not Connecting

**Symptoms**:
- No real-time notifications
- Socket connection errors

**Solution**:
1. Check backend Socket.IO CORS configuration
2. Verify WebSocket connections are allowed
3. Check Render logs for connection attempts

---

## Deployment Checklist

### Backend (Render)
- [ ] `CORS_ORIGIN` includes both client and admin URLs
- [ ] `JWT_SECRET` is set
- [ ] `MONGO_URI` is correct
- [ ] Admin credentials are set
- [ ] Service is running (check logs)

### Client (dreamcleanindia.com)
- [ ] `VITE_API_BASE_URL` points to backend
- [ ] All environment variables from `.env.example` are set
- [ ] Latest code is deployed
- [ ] Website loads correctly
- [ ] Forms work (maid registration, contact)

### Admin (dream-clean-project-admin.vercel.app)
- [ ] `VITE_API_BASE_URL` points to backend
- [ ] Can access `/login` route
- [ ] Login works
- [ ] Dashboard loads
- [ ] API calls work
- [ ] Real-time notifications work

---

## Quick Commands

### Redeploy All Services

```bash
# 1. Push changes to GitHub
git add -A
git commit -m "fix: Update production configuration"
git push origin main

# 2. Vercel will auto-deploy client and admin
# Or manually trigger:
cd apps/client && vercel --prod
cd apps/admin && vercel --prod

# 3. Render will auto-deploy backend
# Or manually trigger from Render dashboard
```

### Check Logs

**Backend (Render)**:
- Go to Render Dashboard → Your Service → Logs

**Client/Admin (Vercel)**:
- Go to Vercel Dashboard → Your Project → Deployments → View Function Logs

### Test API Endpoints

```bash
# Health check
curl https://dreamclean-project.onrender.com/api/health

# Admin login
curl -X POST https://dreamclean-project.onrender.com/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@heirmaids.com","password":"HeirMaids@2024"}'

# Get maids (requires auth token)
curl https://dreamclean-project.onrender.com/api/maids \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Important Notes

1. **Environment Variables**: Always set `VITE_API_BASE_URL` in both client and admin Vercel projects
2. **CORS**: Backend must allow both client and admin URLs
3. **Routing**: Both apps use client-side routing, ensure `vercel.json` is configured
4. **Cache**: Clear browser cache after deployment
5. **Logs**: Check Render and Vercel logs for errors

---

## Support

If you encounter issues:
1. Check browser console for errors
2. Check Render logs for backend errors
3. Verify all environment variables are set
4. Test API endpoints directly
5. Clear browser cache and try again

## Files Updated

- `apps/client/vercel.json` - API proxy for client
- `apps/admin/vercel.json` - API proxy for admin
- `apps/client/src/shared/constants/index.js` - Use env variable
- `apps/admin/src/shared/constants/index.js` - Already using env variable
- `DEPLOYMENT_GUIDE.md` - This file
