# 🚀 Quick Deployment Guide

## Deploy to Vercel (Recommended - Easiest)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   npm run build
   vercel --prod
   ```

3. **Or use Vercel Dashboard:**
   - Go to [vercel.com](https://vercel.com)
   - Import your Git repository
   - It will auto-detect Vite and deploy!
   - Your embed URL: `https://your-app.vercel.app/embed`

## Deploy to Netlify

1. **Via Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   npm run build
   netlify deploy --prod
   ```

2. **Via Netlify Dashboard:**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop your `dist` folder
   - Or connect your Git repository
   - Your embed URL: `https://your-app.netlify.app/embed`

## Deploy to GitHub Pages

1. **Install gh-pages:**
   ```bash
   npm install -D gh-pages
   ```

2. **Add script to package.json:**
   ```json
   {
     "scripts": {
       "deploy:gh-pages": "npm run build && gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.js base path:**
   ```javascript
   export default defineConfig({
     base: '/your-repo-name/',
   })
   ```

4. **Deploy:**
   ```bash
   npm run deploy:gh-pages
   ```

5. **Enable GitHub Pages:**
   - Go to your repo Settings → Pages
   - Source: gh-pages branch
   - Your embed URL: `https://username.github.io/repo-name/embed`

## Testing Embed Locally

1. **Start dev server:**
   ```bash
   npm run dev
   ```

2. **Access embed route:**
   ```
   http://localhost:3000/embed
   ```

3. **Test embed example:**
   - Open `public/embed-example.html` in a browser
   - Update the iframe src to `http://localhost:3000/embed`

## Using the Embed

### Basic Embed Code:
```html
<iframe 
  src="https://YOUR_DEPLOYED_URL/embed?sticker=IMAGE_URL&laptopSize=14"
  width="100%"
  height="600"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
></iframe>
```

### Examples:
- Vercel: `https://your-app.vercel.app/embed`
- Netlify: `https://your-app.netlify.app/embed`
- GitHub Pages: `https://username.github.io/repo/embed`

## Next Steps

1. Build your project: `npm run build`
2. Choose a hosting platform above
3. Deploy!
4. Copy your embed URL
5. Add to your website using the iframe code
6. See `EMBEDDING.md` for advanced features

## Need Help?

Check these files:
- `EMBEDDING.md` - Complete embedding documentation
- `public/embed-example.html` - Live example with JavaScript API
- `src/pages/EmbedPage.jsx` - Embed component source

Happy deploying! 🎉
