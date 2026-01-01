# Deployment Guide

This portfolio is ready to deploy to **Netlify** or **Vercel**. Both platforms offer free hosting with automatic deployments.

## 🚀 Quick Deploy Options

### Option 1: Deploy to Netlify (Recommended)

#### Method A: Deploy via Netlify UI
1. Go to [netlify.com](https://www.netlify.com) and sign up/login
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect your GitHub/GitLab/Bitbucket repository
4. Netlify will auto-detect settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **"Deploy site"**
6. Your site will be live in ~2 minutes! 🎉

#### Method B: Deploy via Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

### Option 2: Deploy to Vercel

#### Method A: Deploy via Vercel UI
1. Go to [vercel.com](https://www.vercel.com) and sign up/login
2. Click **"Add New Project"**
3. Import your GitHub/GitLab/Bitbucket repository
4. Vercel will auto-detect Vite settings
5. Click **"Deploy"**
6. Your site will be live in ~1 minute! 🚀

#### Method B: Deploy via Vercel CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

## 📋 Pre-Deployment Checklist

- ✅ Build tested locally (`npm run build`)
- ✅ All images are in `/public` folder
- ✅ Profile image is named `profile.jpeg`
- ✅ All links and navigation work correctly
- ✅ Responsive design tested on mobile

## 🔧 Configuration Files

### Netlify (`netlify.toml`)
- Build command: `npm run build`
- Publish directory: `dist`
- SPA routing: All routes redirect to `index.html`

### Vercel (`vercel.json`)
- Framework: Vite (auto-detected)
- Output directory: `dist`
- SPA routing: All routes rewrite to `index.html`

## 🌐 Custom Domain Setup

### Netlify
1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow DNS configuration instructions

### Vercel
1. Go to Project settings → Domains
2. Add your domain
3. Configure DNS as instructed

## 📝 Environment Variables

If you need to add environment variables later:
- **Netlify:** Site settings → Environment variables
- **Vercel:** Project settings → Environment Variables

## 🎯 Post-Deployment

After deployment:
1. Test all navigation links
2. Verify images load correctly
3. Test on mobile devices
4. Check contact links (email, phone, social)
5. Share your portfolio URL! 🎉

## 🆘 Troubleshooting

### Build Fails
- Check Node.js version (should be 18+)
- Run `npm install` to ensure dependencies are installed
- Check build logs for specific errors

### Images Not Loading
- Ensure images are in `/public` folder
- Check image paths start with `/` (e.g., `/profile.jpeg`)

### Routing Issues
- Ensure `netlify.toml` or `vercel.json` has SPA redirect rules
- All routes should redirect to `index.html`

## 📊 Performance Tips

- Images are already optimized (WebP format)
- Build output is minified and optimized
- Consider adding a CDN for faster global delivery (already included with Netlify/Vercel)

---

**Need help?** Check the official docs:
- [Netlify Docs](https://docs.netlify.com)
- [Vercel Docs](https://vercel.com/docs)

