# 🎨 Embedding Guide

This guide explains how to embed the Laptop Sticker Preview component into your website.

## Quick Start

### 1. Build for Production

```bash
npm run build
```

This creates a `dist` folder with your production-ready files.

### 2. Deploy to a Hosting Platform

#### Option A: Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
```

#### Option B: Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy!

#### Option C: GitHub Pages
```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts:
# "deploy": "npm run build && gh-pages -d dist"

# Deploy
npm run deploy
```

## Embedding Methods

### Basic iframe Embed

```html
<iframe 
  src="https://your-domain.com/embed"
  width="100%"
  height="600"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  loading="lazy"
></iframe>
```

### With URL Parameters

```html
<iframe 
  src="https://your-domain.com/embed?sticker=https://example.com/sticker.png&laptopSize=14&theme=light"
  width="100%"
  height="600"
  frameborder="0"
></iframe>
```

### Responsive Iframe

```html
<div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden;">
  <iframe 
    src="https://your-domain.com/embed"
    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    loading="lazy"
  ></iframe>
</div>
```

## URL Parameters

| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `sticker` | string | URL of the sticker image to display | `?sticker=https://...` |
| `laptopSize` | number | Laptop screen size: 13, 14, 15, or 16 | `?laptopSize=14` |
| `theme` | string | UI theme: `light` or `dark` | `?theme=dark` |

## JavaScript API

### PostMessage Communication

The embed supports PostMessage API for dynamic updates:

```javascript
// Get iframe reference
const iframe = document.getElementById('sticker-preview');

// Wait for embed to be ready
window.addEventListener('message', (event) => {
  if (event.data.type === 'EMBED_READY') {
    console.log('Embed is ready!');
  }
  
  // Listen for state updates
  if (event.data.type === 'STATE_UPDATE') {
    const { stickerUrl, laptopSize, stickerTransform } = event.data.data;
    console.log('Current state:', event.data.data);
  }
});

// Update sticker image
function updateSticker(url) {
  iframe.contentWindow.postMessage({
    type: 'SET_STICKER',
    data: { url: url }
  }, '*');
}

// Change laptop size
function setLaptopSize(size) {
  iframe.contentWindow.postMessage({
    type: 'SET_LAPTOP_SIZE',
    data: { size: size }
  }, '*');
}

// Request current state
function getState() {
  iframe.contentWindow.postMessage({
    type: 'GET_STATE'
  }, '*');
}
```

### Available Message Types

#### Send to Embed

- `SET_STICKER` - Update the sticker image
  ```javascript
  { type: 'SET_STICKER', data: { url: 'https://...' } }
  ```

- `SET_LAPTOP_SIZE` - Change laptop size
  ```javascript
  { type: 'SET_LAPTOP_SIZE', data: { size: 14 } }
  ```

- `GET_STATE` - Request current state
  ```javascript
  { type: 'GET_STATE' }
  ```

#### Receive from Embed

- `EMBED_READY` - Embed has loaded and is ready
  ```javascript
  { type: 'EMBED_READY' }
  ```

- `STATE_UPDATE` - State has changed
  ```javascript
  { 
    type: 'STATE_UPDATE', 
    data: { 
      stickerUrl: 'https://...',
      laptopSize: 14,
      stickerTransform: { /* ... */ }
    }
  }
  ```

## Security Considerations

### Origin Verification (Optional)

For production, you may want to verify the message origin:

```javascript
// In EmbedPage.jsx
const handleMessage = (event) => {
  // Verify origin
  const allowedOrigins = [
    'https://your-main-site.com',
    'https://www.your-main-site.com'
  ];
  
  if (!allowedOrigins.includes(event.origin)) {
    return; // Reject messages from unknown origins
  }
  
  // Process message...
}
```

### Content Security Policy

Add CSP headers to allow embedding:

```
Content-Security-Policy: frame-ancestors 'self' https://your-parent-site.com;
```

## Deployment Configuration

### Update Base Path (if needed)

If deploying to a subdirectory, update `vite.config.js`:

```javascript
export default defineConfig({
  // For subdirectory deployment
  base: '/stix-preview/',
  
  // For root domain
  base: '/',
})
```

### Environment Variables

Create `.env` files for different environments:

```env
# .env.production
VITE_API_URL=https://api.yoursite.com
VITE_EMBED_ORIGIN=https://yoursite.com
```

## Examples

### WordPress Shortcode

```php
function sticker_preview_shortcode($atts) {
    $atts = shortcode_atts([
        'sticker' => '',
        'size' => '14',
        'height' => '600'
    ], $atts);
    
    $url = "https://your-domain.com/embed?sticker=" . urlencode($atts['sticker']) . "&laptopSize=" . $atts['size'];
    
    return '<iframe src="' . esc_url($url) . '" width="100%" height="' . esc_attr($atts['height']) . '" frameborder="0"></iframe>';
}
add_shortcode('sticker_preview', 'sticker_preview_shortcode');

// Usage: [sticker_preview sticker="https://..." size="14"]
```

### React Component

```jsx
import { useEffect, useRef } from 'react';

function StickerPreview({ stickerUrl, laptopSize = 14 }) {
  const iframeRef = useRef(null);
  
  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data.type === 'STATE_UPDATE') {
        console.log('Sticker state:', event.data.data);
      }
    };
    
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);
  
  useEffect(() => {
    if (iframeRef.current && stickerUrl) {
      iframeRef.current.contentWindow.postMessage({
        type: 'SET_STICKER',
        data: { url: stickerUrl }
      }, '*');
    }
  }, [stickerUrl]);
  
  return (
    <iframe
      ref={iframeRef}
      src={`https://your-domain.com/embed?laptopSize=${laptopSize}`}
      width="100%"
      height="600"
      frameBorder="0"
    />
  );
}
```

## Testing Locally

1. Start the dev server:
   ```bash
   npm run dev
   ```

2. Open the embed example:
   ```
   http://localhost:3000/embed
   ```

3. Test the embed example page:
   ```
   Open: public/embed-example.html in your browser
   ```

## Troubleshooting

### Iframe Not Loading
- Check CORS settings
- Verify the URL is correct
- Check browser console for errors

### PostMessage Not Working
- Ensure iframe has loaded (wait for `EMBED_READY`)
- Verify the iframe `contentWindow` is accessible
- Check for CORS/same-origin policy issues

### Responsive Issues
- Use responsive wrapper (see examples above)
- Set proper viewport meta tag
- Test on different screen sizes

## Support

For issues or questions:
- Check the console for error messages
- Verify all URLs are correct and accessible
- Ensure the embed route is not protected by authentication

## License

Same license as the main project.
