# Production Deployment Checklist

## 🚀 Quick Setup (Follow in Order)

### Step 1: Backend (Render.com) - 2 minutes

1. Go to https://render.com/dashboard
2. Select your service: `dreamclean-project`
3. Click **Environment** tab
4. Update `CORS_ORIGIN` to:
   ```
   https://dreamcleanindia.com,https://dream-clean-project-admin.vercel.app,http://localhost:5173,http://localhost:5174
   ```
5. Click **Save Changes**
6. Wait for redeploy to complete (check Logs tab)

✅ **Verify**: Visit https://dreamclean-project.onrender.com/api/health
Should return: `{"status":"ok"}`

---

### Step 2: Admin App (Vercel) - 3 minutes

1. Go to https://vercel.com/dashboard
2. Select project: `dream-clean-project-admin`
3. Go to **Settings** → **Environment Variables**
4. Add these variables:

   ```
   VITE_API_BASE_URL = https://dreamclean-project.onrender.com
   VITE_CLIENT_URL = https://dreamcleanindia.com
   ```

5. Go to **Deployments** tab
6. Click **⋯** (three dots) on latest deployment
7. Click **Redeploy**
8. Wait for deployment to complete

✅ **Verify**: Visit https://dream-clean-project-admin.vercel.app/login
Should show login page

---

### Step 3: Client App (Vercel) - 3 minutes

1. Go to https://vercel.com/dashboard
2. Select project for `dreamcleanindia.com`
3. Go to **Settings** → **Environment Variables**
4. Add this variable:

   ```
   VITE_API_BASE_URL = https://dreamclean-project.onrender.com
   ```

5. Go to **Deployments** tab
6. Click **⋯** (three dots) on latest deployment
7. Click **Redeploy**
8. Wait for deployment to complete

✅ **Verify**: Visit https://dreamcleanindia.com/
Should load main website

---

### Step 4: Test Admin Login - 1 minute

1. Go to https://dream-clean-project-admin.vercel.app/login
2. Enter credentials:
   - Email: `admin@heirmaids.com`
   - Password: `HeirMaids@2024`
3. Click **Sign In to Dashboard**
4. Should redirect to dashboard

✅ **Success**: You should see the dashboard with stats!

---

## 🔍 Troubleshooting

### Problem: Admin login page not loading

**Check:**
- [ ] Vercel deployment completed successfully
- [ ] No errors in Vercel deployment logs
- [ ] Clear browser cache (Ctrl+Shift+Delete)

**Fix:**
```bash
# Redeploy admin app
cd apps/admin
vercel --prod
```

---

### Problem: Login button does nothing

**Check:**
- [ ] Open browser console (F12)
- [ ] Look for errors in Console tab
- [ ] Check Network tab for failed requests

**Fix:**
1. Verify `VITE_API_BASE_URL` is set in Vercel
2. Check backend CORS includes admin URL
3. Test API directly:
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

---

### Problem: CORS errors

**Error message**: "Access-Control-Allow-Origin"

**Fix:**
1. Go to Render Dashboard
2. Update `CORS_ORIGIN` environment variable
3. Make sure it includes: `https://dream-clean-project-admin.vercel.app`
4. Save and wait for redeploy

---

### Problem: Dashboard loads but no data

**Check:**
- [ ] API calls in Network tab
- [ ] Response status codes
- [ ] Backend logs on Render

**Fix:**
1. Check if backend is running (visit health endpoint)
2. Verify JWT token is being sent in requests
3. Check backend logs for errors

---

## 📋 Final Verification

Run these tests to confirm everything works:

### Test 1: Backend Health
```bash
curl https://dreamclean-project.onrender.com/api/health
```
Expected: `{"status":"ok"}`

### Test 2: Admin Login API
```bash
curl -X POST https://dreamclean-project.onrender.com/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@heirmaids.com","password":"HeirMaids@2024"}'
```
Expected: `{"success":true,"token":"...","admin":{...}}`

### Test 3: Admin Dashboard
1. Visit: https://dream-clean-project-admin.vercel.app/login
2. Login with credentials
3. Check dashboard loads
4. Check stats show numbers
5. Check bookings list loads
6. Check maids list loads

### Test 4: Client Website
1. Visit: https://dreamcleanindia.com/
2. Check homepage loads
3. Try maid registration form
4. Check form submission works

---

## ✅ Success Criteria

- [ ] Backend health endpoint returns OK
- [ ] Admin login page loads
- [ ] Can login successfully
- [ ] Dashboard shows stats
- [ ] Bookings list loads
- [ ] Maids list loads
- [ ] Client website loads
- [ ] Forms work on client site
- [ ] No CORS errors in console
- [ ] No 404 errors on admin routes

---

## 🆘 Still Having Issues?

1. **Check Environment Variables**
   - Vercel: Settings → Environment Variables
   - Render: Environment tab

2. **Check Deployment Logs**
   - Vercel: Deployments → View Function Logs
   - Render: Logs tab

3. **Clear Everything**
   ```bash
   # Clear browser cache
   Ctrl+Shift+Delete (Chrome/Edge)
   Cmd+Shift+Delete (Mac)
   
   # Hard refresh
   Ctrl+Shift+R (Windows)
   Cmd+Shift+R (Mac)
   ```

4. **Redeploy Everything**
   ```bash
   # Push to GitHub (triggers auto-deploy)
   git add -A
   git commit -m "Trigger redeploy"
   git push origin main
   ```

---

## 📞 Need Help?

Check the detailed guide: [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

---

## 🎉 Done!

Once all checks pass, your production deployment is complete!

- Client: https://dreamcleanindia.com/ ✅
- Admin: https://dream-clean-project-admin.vercel.app/ ✅
- Backend: https://dreamclean-project.onrender.com ✅
