# Vercel Deployment Guide for College Ride Share

## 🚀 Deploy Frontend to Vercel

### Step 1: Make Repository Public (if private)
1. Go to: https://github.com/siddharthg-7/College-Ride
2. Click **Settings** → **General**
3. Scroll to **Danger Zone**
4. Click **Change visibility** → **Make public**

### Step 2: Deploy to Vercel

#### Option A: Using Vercel Website
1. Go to https://vercel.com
2. Click **"Add New Project"**
3. Import from GitHub: `siddharthg-7/College-Ride`
4. Configure:
   - **Framework Preset**: Next.js
   - **Root Directory**: `web`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`

#### Option B: Using Vercel CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to web directory
cd web

# Deploy
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name: college-ride-share
# - Directory: ./
# - Override settings? No
```

### Step 3: Environment Variables
In Vercel Dashboard → Settings → Environment Variables, add:

```
NEXT_PUBLIC_API_URL=https://your-backend-url.com
```

### Step 4: Deploy Backend (Optional)

#### Deploy to Render/Railway/Heroku:
1. Create new Web Service
2. Connect GitHub repo
3. Set:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `node src/server-simple-demo.js`
   - **Port**: 3000

### Step 5: Update Frontend API URL
After backend is deployed, update environment variable:
```
NEXT_PUBLIC_API_URL=https://your-backend-url.com
```

## ✅ Deployment Checklist

- [ ] Repository is public
- [ ] Vercel project created
- [ ] Root directory set to `web`
- [ ] Build successful
- [ ] Environment variables configured
- [ ] Backend deployed (optional)
- [ ] API URL updated

## 🎨 Your App Features
- ✅ Black/Pink/Cream premium theme
- ✅ Full ride-sharing functionality
- ✅ Real-time chat
- ✅ Wallet system
- ✅ Safety features
- ✅ Ratings & gamification

## 📝 Notes
- The `vercel.json` file is already configured
- Build time: ~2-3 minutes
- Free tier: Unlimited deployments
- Custom domain: Available on all plans

## 🔗 Useful Links
- Vercel Dashboard: https://vercel.com/dashboard
- Vercel Docs: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment
