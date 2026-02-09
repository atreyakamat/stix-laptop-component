# 🚀 Netlify Deployment Guide

## Quick Deploy (Easiest Method)

### Option 1: Deploy via Netlify Dashboard (Drag & Drop)

1. **Build your project:**
   ```bash
   npm run build
   ```

2. **Deploy:**
   - Go to [netlify.com](https://app.netlify.com)
   - Sign in or create an account
   - Click "Add new site" → "Deploy manually"
   - Drag and drop your `dist` folder
   - Done! 🎉

### Option 2: Deploy via Git (Recommended for Auto-Updates)

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Ready for Netlify deployment"
   git push origin main
   ```

2. **Connect to Netlify:**
   - Go to [netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose "GitHub" and authorize
   - Select your repository: `stix-laptop-component`
   - Netlify will auto-detect settings ✅
   - Click "Deploy site"

### Option 3: Deploy via Netlify CLI

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login:**
   ```bash
   netlify login
   ```

3. **Initialize and deploy:**
   ```bash
   npm run build
   netlify deploy --prod
   ```

---

## ✅ Pre-configured Settings

Your project is already configured with:

- ✅ **Build command:** `npm run build`
- ✅ **Publish directory:** `dist`
- ✅ **Node version:** 18 (specified in `.nvmrc`)
- ✅ **SPA redirects:** React Router support
- ✅ **CORS headers:** Embed support enabled
- ✅ **Asset caching:** Optimized for performance
- ✅ **Security headers:** Production-ready

---

## 🔧 Configuration Files

### `netlify.toml`
Main configuration file with:
- Build settings
- Redirects for React Router
- CORS headers for `/embed` route
- Caching headers for static assets
- Security headers

### `public/_redirects`
Backup redirect rules (Netlify uses this too)

### `.nvmrc`
Node version specification (v18)

---

## 🌐 Your Live URLs

After deployment, you'll get:

```
Main site:    https://your-app.netlify.app
Embed widget: https://your-app.netlify.app/embed
```

### Custom Domain (Optional)

1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow DNS setup instructions

---

## 🧪 Test Before Deploy

```bash
# Build and preview locally
npm run build
npm run preview

# Visit http://localhost:4173
```

---

## 📝 Post-Deployment Checklist

After deploying, update these URLs:

### 1. Update Widget URL
Edit `public/widget.js` line 12:
```javascript
baseUrl: 'https://your-app.netlify.app'
```

### 2. Update Example Files
- `public/embed-example.html` - Update iframe src
- `public/widget-example.html` - Update script src

### 3. Test Embed
```html
<iframe 
  src="https://your-app.netlify.app/embed?sticker=IMAGE_URL&laptopSize=14"
  width="100%"
  height="600"
></iframe>
```

---

## 🔍 Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### 404 Errors on Routes
✅ Already fixed with redirects in `netlify.toml` and `_redirects`

### Environment Variables
Add in Netlify Dashboard:
- Site settings → Environment variables
- Add your variables
- Redeploy

### Performance Issues
- ✅ Asset caching enabled
- ✅ Manual chunks for vendor code
- ✅ Gzip compression enabled

---

## ⚡ Performance Optimizations

Already configured:
- **Code splitting:** React and Three.js in separate chunks
- **Asset caching:** 1 year cache for static files
- **Gzip compression:** Enabled
- **No source maps:** Disabled in production
- **Optimized builds:** Vite production mode

---

## 🎯 Deployment Checklist

Before deploying:
- [ ] Run `npm run build` successfully
- [ ] Test with `npm run preview`
- [ ] Check all routes work
- [ ] Test embed route: `/embed`
- [ ] Verify 3D rendering works
- [ ] Check mobile responsiveness

After deploying:
- [ ] Test live site
- [ ] Test embed widget
- [ ] Update widget.js baseUrl
- [ ] Update example files
- [ ] Test custom domain (if using)

---

## 📊 Build Output

Expected build output:
```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js      # Main app
│   ├── react-vendor-[hash].js   # React bundle
│   ├── three-vendor-[hash].js   # Three.js bundle
│   └── index-[hash].css     # Styles
├── widget.js
├── embed-example.html
├── widget-example.html
└── _redirects
```

---

## 🚀 One-Command Deploy

After initial setup, deploy with:

```bash
npm run deploy:netlify
```

This will:
1. Build your project
2. Deploy to production

---

## 🆘 Need Help?

1. Check [Netlify Status](https://www.netlifystatus.com/)
2. Review [Netlify Docs](https://docs.netlify.com/)
3. Check deploy logs in Netlify Dashboard
4. Verify `netlify.toml` syntax

---

## 🎊 Success!

Your app is now live at:
```
https://[your-site-name].netlify.app
```

Share your embed widget:
```html
<iframe src="https://[your-site-name].netlify.app/embed"></iframe>
```

Happy deploying! 🚀
