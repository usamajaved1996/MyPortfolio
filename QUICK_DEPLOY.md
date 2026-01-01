# 🚀 Quick Deployment Guide

Your portfolio is ready to deploy! Choose one of the options below.

## Option 1: Deploy to Netlify (Easiest)

### Steps:
1. **Push to GitHub** (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Portfolio"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Netlify**:
   - Go to [app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub account
   - Select your portfolio repository
   - Netlify auto-detects:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"
   - Done! Your site is live! 🎉

### Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

---

## Option 2: Deploy to Vercel (Fastest)

### Steps:
1. **Push to GitHub** (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Portfolio"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel auto-detects Vite
   - Click "Deploy"
   - Done! Your site is live! 🚀

### Or use Vercel CLI:
```bash
npm install -g vercel
vercel --prod
```

---

## ✅ Pre-Deployment Checklist

- [x] Build tested (`npm run build` works)
- [x] Configuration files created (`netlify.toml` & `vercel.json`)
- [x] All images in `/public` folder
- [x] Profile image is `profile.jpeg`

---

## 🎯 What Happens After Deployment?

1. You'll get a live URL (e.g., `yourname.netlify.app` or `yourname.vercel.app`)
2. Every push to GitHub = automatic redeploy
3. You can add a custom domain later

---

## 💡 Pro Tips

- **Netlify** offers better free tier for static sites
- **Vercel** is faster for deployments
- Both support custom domains
- Both have automatic HTTPS
- Both offer free SSL certificates

---

## 🆘 Need Help?

- Build works locally ✅
- Configuration files ready ✅
- Just connect your repo and deploy!

**Your portfolio is production-ready!** 🎉

