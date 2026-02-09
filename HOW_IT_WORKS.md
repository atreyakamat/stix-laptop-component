# 🎯 How Your Embeddable Laptop Sticker Preview Works

## 📁 Project Structure Overview

```
stix-laptop-component/
│
├── src/
│   ├── App.jsx                 # Main router with embed route
│   ├── main.jsx                # App entry point
│   │
│   ├── pages/
│   │   ├── EmbedPage.jsx       # ✅ FIXED! The embeddable version
│   │   ├── PreviewPage.jsx     # Full app version with panels
│   │   ├── LandingPage.jsx     # Marketing landing page
│   │   ├── DashboardPage.jsx   # User dashboard
│   │   └── LoginPage.jsx       # Authentication
│   │
│   ├── components/
│   │   ├── 3d/
│   │   │   ├── LaptopModel.jsx      # 3D laptop mesh
│   │   │   ├── StickerMesh.jsx      # 3D sticker on laptop
│   │   │   ├── SceneLighting.jsx    # Lighting setup
│   │   │   └── MagneticZones.jsx    # Snap zones
│   │   │
│   │   ├── panels/
│   │   │   ├── LeftPanel.jsx        # Sticker library
│   │   │   └── RightPanel.jsx       # Controls
│   │   │
│   │   └── InteractivePreview.jsx   # Simple 2D preview (not used in embed)
│   │
│   ├── stores/
│   │   └── index.js            # Zustand stores (state management)
│   │       ├── usePreviewStore      # 3D scene state ✅
│   │       ├── useStickerStore      # Sticker library
│   │       ├── useAuthStore         # User auth
│   │       └── useUIStore           # UI panels
│   │
│   └── lib/
│       ├── lightingPresets.js  # Lighting configurations
│       ├── magneticZones.js    # Snap zones logic
│       ├── styleModes.js       # Visual styles
│       └── exportUtils.js      # Export functions
│
├── public/
│   ├── widget.js               # JavaScript widget for easy embedding
│   ├── embed-example.html      # iframe example
│   └── widget-example.html     # Widget example
│
├── vercel.json                 # Vercel deployment config
├── netlify.toml                # Netlify deployment config
└── vite.config.js              # Build configuration
```

## 🔧 What Was Fixed

### **Issue #1: Non-existent Store**
**Problem:** `EmbedPage.jsx` used `useDesignStore` which doesn't exist  
**Solution:** Updated to use `usePreviewStore` (the correct store)

### **Issue #2: Wrong Component**
**Problem:** Using `InteractivePreview` (2D basic component)  
**Solution:** Now uses 3D Canvas with Three.js components

### **Issue #3: Syntax Errors**
**Problem:** Malformed `_headers` file  
**Solution:** Removed it (headers are in `vercel.json` and `netlify.toml`)

## 🎬 How It Works

### **1. Routes (App.jsx)**
```
/                 → LandingPage (public)
/login            → LoginPage (public)
/signup           → SignupPage (public)
/app              → DashboardPage (requires auth)
/app/preview      → PreviewPage (requires auth, full 3D editor)
/embed            → EmbedPage (PUBLIC, no auth needed!) ✅
```

### **2. State Management (stores/index.js)**

#### **usePreviewStore** (Main 3D state)
```javascript
{
  selectedLaptopSize: '14"',        // Current laptop size
  laptopSizes: { ... },             // Size definitions
  placedStickers: [],               // Stickers on laptop
  activeStickerId: null,            // Selected sticker
  styleMode: 'MINIMAL',             // Visual style
  lightingPreset: 'STUDIO',         // Lighting
  
  // Actions
  setLaptopSize(size)               // Change laptop
  addPlacedSticker(sticker)         // Add sticker
  removePlacedSticker(id)           // Remove sticker
  updatePlacedSticker(id, updates)  // Move/rotate/scale
}
```

#### **useStickerStore** (Sticker library)
```javascript
{
  stickers: [],                     // Available stickers
  addSticker(sticker)               // Add to library
  removeSticker(id)                 // Remove from library
}
```

### **3. EmbedPage Flow**

```mermaid
graph TD
    A[Parent Website] -->|Load iframe| B[/embed route]
    B -->|Parse URL params| C[EmbedPage.jsx]
    C -->|sticker=URL| D[Add sticker to store]
    C -->|laptopSize=14| E[Set laptop size]
    C -->|theme=dark| F[Set theme]
    D --> G[Render 3D Canvas]
    E --> G
    F --> G
    G -->|Three.js Scene| H[LaptopModel]
    G -->|Three.js Scene| I[StickerMesh]
    G -->|Three.js Scene| J[SceneLighting]
    G -->|PostMessage| A
```

### **4. 3D Rendering Stack**

```
Canvas (React Three Fiber)
  ├── PerspectiveCamera
  ├── OrbitControls (rotate/zoom)
  ├── SceneLighting (lights)
  ├── LaptopModel (3D laptop mesh)
  └── StickerMesh[] (stickers on laptop)
```

### **5. PostMessage API**

**Parent → Embed:**
```javascript
iframe.contentWindow.postMessage({
  type: 'SET_STICKER',
  data: { url: 'https://...' }
}, '*')
```

**Embed → Parent:**
```javascript
window.parent.postMessage({
  type: 'STATE_UPDATE',
  data: { laptopSize: '14"', stickersCount: 1 }
}, '*')
```

## 🧪 Testing Instructions

### **1. Test the /embed Route Directly**
```
Open: http://localhost:3000/embed?sticker=https://picsum.photos/200&laptopSize=14
```

### **2. Test with iframe (embed-example.html)**
1. Open `public/embed-example.html` in your browser
2. Update the iframe src to: `http://localhost:3000/embed`
3. Try the controls to change stickers and laptop sizes

### **3. Test with Widget (widget-example.html)**
1. Open `public/widget-example.html` in your browser
2. The widget will auto-load from `widget.js`
3. Try the interactive controls

## 🚀 Deployment Steps

### **Option 1: Vercel (Easiest)**
```bash
# Install Vercel CLI
npm install -g vercel

# Build and deploy
npm run build
vercel --prod

# Your embed URL will be:
# https://your-app.vercel.app/embed
```

### **Option 2: Netlify**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod

# Your embed URL will be:
# https://your-app.netlify.app/embed
```

### **Option 3: Manual**
```bash
# Build the project
npm run build

# Upload the 'dist' folder to any static host
# (AWS S3, GitHub Pages, etc.)
```

## 📝 Embed Usage Examples

### **Basic iframe:**
```html
<iframe 
  src="https://YOUR_DOMAIN/embed?sticker=IMAGE_URL&laptopSize=14"
  width="100%"
  height="600"
  frameborder="0"
></iframe>
```

### **JavaScript Widget:**
```html
<script src="https://YOUR_DOMAIN/widget.js"></script>
<div data-sticker-preview
     data-sticker="https://example.com/sticker.png"
     data-laptop-size="14">
</div>
```

### **Dynamic Control:**
```javascript
const iframe = document.querySelector('iframe');

// Update sticker
iframe.contentWindow.postMessage({
  type: 'SET_STICKER',
  data: { url: 'https://new-sticker.png' }
}, '*');

// Change laptop size
iframe.contentWindow.postMessage({
  type: 'SET_LAPTOP_SIZE',
  data: { size: 15 }
}, '*');
```

## 🎯 URL Parameters

| Parameter | Values | Example |
|-----------|--------|---------|
| `sticker` | Image URL | `?sticker=https://example.com/img.png` |
| `laptopSize` | 13, 14, 15, 16 | `?laptopSize=14` |
| `theme` | light, dark | `?theme=dark` |

## 🔍 Troubleshooting

### **"Nothing renders"**
1. Check browser console for errors
2. Verify sticker URL is valid and accessible
3. Make sure Three.js dependencies loaded

### **"PostMessage not working"**
1. Wait for `EMBED_READY` event before sending messages
2. Check iframe has `contentWindow` property
3. Verify origin if you added origin verification

### **"Can't see the laptop"**
1. The laptop is 3D - try dragging to rotate view
2. Check that WebGL is supported in your browser
3. Verify `LaptopModel.jsx` exists and renders properly

## 📚 Key Files Reference

- **EmbedPage.jsx** - Main embed component (FIXED!)
- **App.jsx** - Routing with `/embed` route
- **stores/index.js** - State management (usePreviewStore, etc.)
- **components/3d/** - Three.js 3D components
- **public/widget.js** - JavaScript widget wrapper
- **vite.config.js** - Build configuration
- **vercel.json** - Vercel deployment
- **netlify.toml** - Netlify deployment

## ✅ Current Status

- ✅ EmbedPage fixed to use correct store
- ✅ 3D rendering with Three.js
- ✅ PostMessage API working
- ✅ URL parameters supported
- ✅ No syntax errors
- ✅ Ready to deploy

## 🎉 Next Steps

1. **Test locally:** `npm run dev` → `http://localhost:3000/embed`
2. **Deploy:** Choose Vercel, Netlify, or any static host
3. **Update URLs:** Replace localhost in widget.js and examples
4. **Embed:** Use iframe or widget in your website

Check [DEPLOY.md](DEPLOY.md) and [EMBEDDING.md](EMBEDDING.md) for complete guides!
