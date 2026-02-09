# Public Assets

This folder contains static assets and examples for the Laptop Sticker Preview application.

## Files

- `embed-example.html` - A complete example of how to embed the sticker preview widget in your website, including:
  - Live iframe embed
  - JavaScript API examples
  - Interactive controls
  - Code snippets

## Testing the Embed Example

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open `embed-example.html` in your browser

3. The example demonstrates:
   - Basic iframe embedding
   - PostMessage API communication
   - Dynamic updates via JavaScript
   - URL parameters

## Usage in Production

After deploying your app, update the iframe `src` in `embed-example.html` from:
```
http://localhost:3000/embed
```

to your production URL:
```
https://your-domain.com/embed
```

For complete documentation, see `EMBEDDING.md` in the project root.
