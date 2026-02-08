# Quick Fix for Production Admin Dashboard Issue

## The Problem
Admin dashboard not loading in production because API calls are failing.

## Quick Solution (5 minutes)

### Step 1: Set Environment Variable in Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project
3. Go to **Settings** → **Environment Variables**
4. Add this variable:

```
Name: VITE_API_BASE_URL
Value: https://dreamclean-project.onrender.com
```

5. Click **Save**

### Step 2: Redeploy

Click **Deployments** → **Redeploy** (on the latest deployment)

OR

Push any change to trigger auto-deploy:
```bash
git commit --allow-empty -m "Trigger redeploy"
git push origin main
```

### Step 3: Update Backend CORS (if needed)

1. Go to [Render Dashboard](https://render.com/dashboard)
2. Select your backend service
3. Go to **Environment** tab
4. Update `CORS_ORIGIN` to include your Vercel URL:

```
CORS_ORIGIN=https://your-app.vercel.app,http://localhost:5173
```

5. Click **Save Changes** (will auto-redeploy)

### Step 4: Test

1. Go to `https://your-app.vercel.app/admin/login`
2. Login with:
   - Email: `admin@heirmaids.com`
   - Password: `HeirMaids@2024`
3. Should work! ✅

## If Still Not Working

### Check 1: Verify Environment Variable
```bash
# In your terminal
vercel env ls
```

Should show `VITE_API_BASE_URL`

### Check 2: Check Browser Console
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for errors
4. Go to Network tab
5. Check if API calls are going to the right URL

### Check 3: Test API Directly
Open browser console and run:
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

Should return a token.

## Files Changed

The following files have been updated to fix the issue:

1. **apps/client/vercel.json** - Added API proxy
2. **apps/client/src/shared/constants/index.js** - Use environment variable for API URL
3. **PRODUCTION_DEPLOYMENT.md** - Full deployment guide
4. **QUICK_FIX.md** - This file

## What Was Wrong

### Before:
- API calls went to `/api` (relative path)
- Worked locally because Vite proxy forwarded to `localhost:4000`
- Failed in production because no proxy exists

### After:
- API calls go to `VITE_API_BASE_URL` (your backend URL)
- Works in production because it points directly to backend
- Still works locally with fallback to `/api`

## Need Help?

Check the full guide: [PRODUCTION_DEPLOYMENT.md](./PRODUCTION_DEPLOYMENT.md)
