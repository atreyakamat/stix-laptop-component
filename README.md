# 🎨 Laptop Sticker Preview Component

An interactive 3D laptop sticker preview tool built with React, Three.js, and Vite. Perfect for e-commerce stores, print-on-demand platforms, or anyone selling laptop stickers.

## ✨ Features

- 🖼️ **Interactive 3D Preview** - Realistic laptop rendering with Three.js
- 📏 **Multiple Laptop Sizes** - Support for 13", 14", 15", and 16" laptops
- 🎯 **Drag & Drop** - Easy sticker positioning
- 🔄 **Resize & Rotate** - Full transform controls
- 🎨 **Lighting Presets** - Multiple lighting environments
- 📱 **Responsive Design** - Works on all devices
- 🔗 **Embeddable** - Easy to integrate into any website
- 📤 **Export** - Save designs as images or share URLs

## 🚀 Quick Start

### Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Visit [http://localhost:3000](http://localhost:3000) to see the app.

## 🌐 Deploy & Embed

This project is ready to deploy to Netlify with one command!

### Deploy Options

#### Quick Deploy (Recommended)

**Option 1: One Command Deploy**
```bash
# Windows
deploy-netlify.bat

# Mac/Linux
chmod +x deploy-netlify.sh
./deploy-netlify.sh
```

**Option 2: Drag & Drop**
```bash
npm run build
# Then drag the 'dist' folder to netlify.com
```

**Option 3: GitHub Integration**
- Push to GitHub
- Connect repository at netlify.com
- Auto-deploys on every push!

See **[NETLIFY_DEPLOY.md](NETLIFY_DEPLOY.md)** for detailed instructions.

### Other Hosting

- **Vercel** (Recommended): `npm run deploy:vercel`
- **Netlify**: `npm run deploy:netlify`
- **GitHub Pages**: See [DEPLOY.md](DEPLOY.md)

See [DEPLOY.md](DEPLOY.md) for detailed deployment instructions.

### Embed in Your Website

#### Option 1: Simple iframe
```html
<iframe 
  src="https://your-deployed-url.com/embed?sticker=IMAGE_URL&laptopSize=14"
  width="100%"
  height="600"
  frameborder="0"
></iframe>
```

#### Option 2: JavaScript Widget (Easiest)
```html
<script src="https://your-deployed-url.com/widget.js"></script>

<div data-sticker-preview
     data-sticker="https://example.com/sticker.png"
     data-laptop-size="14">
</div>
```

See [EMBEDDING.md](EMBEDDING.md) for complete embedding documentation and JavaScript API reference.

## 📁 Project Structure

```
stix-laptop-component/
├── src/
│   ├── components/       # React components
│   │   ├── 3d/          # Three.js 3D components
│   │   ├── panels/      # UI panels
│   │   └── ...
│   ├── lib/             # Utilities & configs
│   ├── pages/           # Page components
│   ├── stores/          # State management (Zustand)
│   ├── App.jsx          # Main app & routing
│   └── main.jsx         # Entry point
├── public/              # Static assets
│   ├── widget.js        # Embeddable widget script
│   ├── embed-example.html
│   └── widget-example.html
├── EMBEDDING.md         # Embedding documentation
├── DEPLOY.md           # Deployment guide
└── package.json
```

## 🎯 Routes

- `/` - Landing page
- `/login` - Login page
- `/signup` - Signup page
- `/app` - Dashboard (protected)
- `/app/preview` - Preview editor (protected)
- `/embed` - **Embeddable widget** (public, no auth)

## 🛠️ Tech Stack

- **Frontend**: React 18, React Router
- **3D Graphics**: Three.js, React Three Fiber, Drei
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Language**: JavaScript (ES6+)

## 🔌 JavaScript API

When embedded, the widget supports PostMessage API for dynamic control:

```javascript
const iframe = document.getElementById('widget');

// Update sticker
iframe.contentWindow.postMessage({
  type: 'SET_STICKER',
  data: { url: 'https://example.com/sticker.png' }
}, '*');

// Change laptop size
iframe.contentWindow.postMessage({
  type: 'SET_LAPTOP_SIZE',
  data: { size: 15 }
}, '*');

// Listen for state changes
window.addEventListener('message', (event) => {
  if (event.data.type === 'STATE_UPDATE') {
    console.log(event.data.data);
  }
});
```

See [EMBEDDING.md](EMBEDDING.md) for complete API documentation.

## 📚 Examples

Open these files in your browser after starting the dev server:

- `public/embed-example.html` - iframe embed with JavaScript API
- `public/widget-example.html` - JavaScript widget demo

## 🎨 Customization

### Update Base URL

After deployment, update the base URL in:
- `public/widget.js` (line 12)
- `public/embed-example.html` (iframe src)
- `public/widget-example.html` (StickerPreview.init)

### Configure Hosting

Update `vite.config.js` for subdirectory deployment:
```javascript
export default defineConfig({
  base: '/your-subdirectory/', // For subdirectory
  // base: '/', // For root domain
})
```

## 🔒 Authentication

The main app routes (`/app/*`) require authentication. The `/embed` route is public and doesn't require authentication, making it perfect for embedding in external websites.

## 📦 Build Output

Running `npm run build` creates a `dist` folder with:
- Optimized JavaScript bundles
- Minified CSS
- Static assets
- widget.js for embedding
- Example HTML files

The build is optimized for:
- Code splitting
- Tree shaking
- Asset optimization
- Vendor chunking (React, Three.js)

## 🤝 Contributing

This is a standalone embeddable component. Feel free to:
- Add new laptop models
- Enhance the 3D rendering
- Add more lighting presets
- Improve mobile responsiveness
- Add new export formats

## 📄 License

MIT License - feel free to use in your projects!

## 🆘 Support

For issues or questions:
- Check [EMBEDDING.md](EMBEDDING.md) for embedding help
- Check [DEPLOY.md](DEPLOY.md) for deployment issues
- Review browser console for error messages
- Ensure all URLs are correct and accessible

## 🎉 Credits

Built with ❤️ using:
- [React](https://react.dev/)
- [Three.js](https://threejs.org/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)

---

**Ready to embed?** Check out [DEPLOY.md](DEPLOY.md) to get started! 🚀
