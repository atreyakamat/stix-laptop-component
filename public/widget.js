/**
 * Sticker Preview Widget
 * Easy-to-use JavaScript widget for embedding the sticker preview
 * 
 * Usage:
 * <script src="https://your-domain.com/widget.js"></script>
 * <div id="sticker-preview" 
 *      data-sticker="https://example.com/sticker.png"
 *      data-laptop-size="14"
 *      data-theme="light">
 * </div>
 * <script>
 *   StickerPreview.init();
 * </script>
 */

(function() {
  'use strict';

  const StickerPreview = {
    /**
     * Base URL of the hosted preview app
     * Update this after deployment
     */
    baseUrl: 'http://localhost:3000', // Change to your deployed URL

    /**
     * Initialize all preview widgets on the page
     */
    init: function(config = {}) {
      this.baseUrl = config.baseUrl || this.baseUrl;
      const containers = document.querySelectorAll('[data-sticker-preview]');
      
      containers.forEach(container => {
        this.createWidget(container);
      });
    },

    /**
     * Create a single widget
     */
    createWidget: function(container) {
      const stickerUrl = container.dataset.sticker || '';
      const laptopSize = container.dataset.laptopSize || '14';
      const theme = container.dataset.theme || 'light';
      const height = container.dataset.height || '600px';
      
      // Build embed URL
      const params = new URLSearchParams({
        sticker: stickerUrl,
        laptopSize: laptopSize,
        theme: theme
      });
      
      const embedUrl = `${this.baseUrl}/embed?${params.toString()}`;
      
      // Create iframe
      const iframe = document.createElement('iframe');
      iframe.src = embedUrl;
      iframe.style.width = '100%';
      iframe.style.height = height;
      iframe.style.border = 'none';
      iframe.style.borderRadius = '8px';
      iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
      iframe.setAttribute('loading', 'lazy');
      
      // Store iframe reference
      container.stickerPreviewIframe = iframe;
      
      // Clear container and add iframe
      container.innerHTML = '';
      container.appendChild(iframe);
      
      // Setup message listener
      this.setupMessageListener(container, iframe);
      
      return iframe;
    },

    /**
     * Setup PostMessage listener for a widget
     */
    setupMessageListener: function(container, iframe) {
      window.addEventListener('message', (event) => {
        // Verify origin if needed
        // if (event.origin !== this.baseUrl) return;
        
        const { type, data } = event.data;
        
        // Dispatch custom events on the container
        if (type === 'EMBED_READY') {
          container.dispatchEvent(new CustomEvent('stickerPreviewReady'));
        } else if (type === 'STATE_UPDATE') {
          container.dispatchEvent(new CustomEvent('stickerPreviewUpdate', { 
            detail: data 
          }));
        }
      });
    },

    /**
     * Update sticker for a specific widget
     */
    updateSticker: function(container, stickerUrl) {
      const iframe = container.stickerPreviewIframe;
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({
          type: 'SET_STICKER',
          data: { url: stickerUrl }
        }, '*');
      }
    },

    /**
     * Update laptop size for a specific widget
     */
    updateLaptopSize: function(container, laptopSize) {
      const iframe = container.stickerPreviewIframe;
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({
          type: 'SET_LAPTOP_SIZE',
          data: { size: parseInt(laptopSize) }
        }, '*');
      }
    },

    /**
     * Get current state from a widget
     */
    getState: function(container, callback) {
      const iframe = container.stickerPreviewIframe;
      if (iframe && iframe.contentWindow) {
        // Setup one-time listener
        const handler = (event) => {
          if (event.data.type === 'STATE_UPDATE') {
            callback(event.data.data);
            window.removeEventListener('message', handler);
          }
        };
        window.addEventListener('message', handler);
        
        // Request state
        iframe.contentWindow.postMessage({
          type: 'GET_STATE'
        }, '*');
      }
    }
  };

  // Expose to global scope
  window.StickerPreview = StickerPreview;

  // Auto-initialize if DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      // Auto-init can be disabled with data-no-auto-init
      if (!document.querySelector('[data-no-auto-init]')) {
        StickerPreview.init();
      }
    });
  }
})();
