# ✅ Netlify Deployment Checklist

## Pre-Deployment Status

### ✅ Configuration Files
- [x] `netlify.toml` - Build settings, redirects, headers
- [x] `public/_redirects` - SPA routing support
- [x] `.nvmrc` - Node version 18
- [x] `vite.config.js` - Optimized build settings
- [x] `.gitignore` - Netlify folder ignored

### ✅ Build Optimization
- [x] Code splitting (React, Three.js, Animation vendors)
- [x] Asset caching headers (1 year)
- [x] Gzip compression enabled
- [x] esbuild minification
- [x] No source maps in production
- [x] CORS headers for /embed route

### ✅ Build Test
- [x] `npm run build` completed successfully
- [x] Output size: ~1.3 MB total
  - React vendor: 163 KB
  - Three.js vendor: 869 KB
  - Animation vendor: 114 KB
  - Main app: 117 KB
  - CSS: 45 KB

### ✅ Dist Folder Contents
- [x] index.html
- [x] _redirects
- [x] assets/ (JS & CSS bundles)
- [x] widget.js
- [x] embed-example.html
- [x] widget-example.html
- [x] favicon.svg
- [x] README.md

---

## 🚀 Ready to Deploy!

Choose your deployment method:

### Method 1: One-Command Deploy ⚡
```bash
# Windows
deploy-netlify.bat

# Mac/Linux
./deploy-netlify.sh
```

### Method 2: Manual CLI
```bash
npm run build
netlify deploy --prod
```

### Method 3: Drag & Drop
1. Build: `npm run build`
2. Go to: [netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `dist` folder
4. Done!

### Method 4: GitHub Auto-Deploy
1. Push to GitHub
2. Connect repo at netlify.com
3. Auto-deploys on every commit

---

## 📋 Post-Deployment Tasks

After deployment, you'll need to:

### 1. Update Widget URL
File: `public/widget.js` (line 12)
```javascript
baseUrl: 'https://your-app.netlify.app'
```

### 2. Rebuild & Redeploy
```bash
npm run build
netlify deploy --prod
```

### 3. Test Your Live Site
- [ ] Main site loads: `https://your-app.netlify.app`
- [ ] Embed route works: `https://your-app.netlify.app/embed`
- [ ] All routes work (React Router)
- [ ] 3D rendering works
- [ ] Sticker dragging works
- [ ] Camera rotation works
- [ ] Mobile responsive

### 4. Test Embed Widget
```html
<iframe 
  src="https://your-app.netlify.app/embed?sticker=https://picsum.photos/200&laptopSize=14"
  width="100%"
  height="600"
></iframe>
```

### 5. Optional: Custom Domain
- Site settings → Domain management
- Add custom domain
- Update DNS records
- Wait for DNS propagation

---

## 🎯 Your URLs

After deployment:

```
Main App:     https://your-app.netlify.app
Embed Widget: https://your-app.netlify.app/embed
Examples:     https://your-app.netlify.app/embed-example.html
              https://your-app.netlify.app/widget-example.html
```

Test embed with:
```
https://your-app.netlify.app/embed?sticker=IMAGE_URL&laptopSize=14
```

---

## 🔍 Troubleshooting

### Build fails
```bash
# Clear everything
rm -rf node_modules dist
npm install
npm run build
```

### Routes return 404
✅ Already fixed with _redirects file

### Embed not working
Check CORS headers in netlify.toml (already configured)

### Slow performance
✅ Already optimized:
- Asset caching enabled
- Code splitting configured
- Gzip compression active

---

## 📊 Build Statistics

| Bundle | Size | Gzipped |
|--------|------|---------|
| React vendor | 163 KB | 53 KB |
| Three.js vendor | 869 KB | 240 KB |
| Animation vendor | 114 KB | 39 KB |
| Main app | 117 KB | 28 KB |
| CSS | 45 KB | 8 KB |
| **Total** | **~1.3 MB** | **~368 KB** |

---

## ✨ All Set!

Your project is 100% ready for Netlify deployment.

Run `deploy-netlify.bat` (Windows) or `./deploy-netlify.sh` (Mac/Linux) to deploy now!

Or follow the detailed guide in **[NETLIFY_DEPLOY.md](NETLIFY_DEPLOY.md)**
