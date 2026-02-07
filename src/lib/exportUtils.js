// Preview Export Utilities
// Generates high-resolution preview images from the 3D canvas

/**
 * Capture the canvas as a data URL
 */
export const captureCanvas = (gl, width = 1920, height = 1080) => {
  return new Promise((resolve, reject) => {
    try {
      // Get current canvas size
      const canvas = gl.domElement
      
      // Create a temporary canvas for high-res capture
      const tempCanvas = document.createElement('canvas')
      tempCanvas.width = width
      tempCanvas.height = height
      const ctx = tempCanvas.getContext('2d')
      
      // Draw the WebGL canvas to the temp canvas
      ctx.drawImage(canvas, 0, 0, width, height)
      
      // Get data URL
      const dataUrl = tempCanvas.toDataURL('image/png', 1.0)
      resolve(dataUrl)
    } catch (error) {
      reject(error)
    }
  })
}

/**
 * Capture canvas directly from WebGL context
 * Call this right after a render, before any other operations
 */
export const captureWebGLCanvas = (gl) => {
  // Preserve drawing buffer must be true for this to work
  const canvas = gl.domElement
  
  // Force render and capture
  return canvas.toDataURL('image/png', 1.0)
}

/**
 * Download the captured image
 */
export const downloadImage = (dataUrl, filename = 'stix-preview.png') => {
  const link = document.createElement('a')
  link.href = dataUrl
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/**
 * Generate a unique filename based on timestamp
 */
export const generateFilename = (prefix = 'stix-preview') => {
  const now = new Date()
  const timestamp = now.toISOString().replace(/[:.]/g, '-').slice(0, 19)
  return `${prefix}-${timestamp}.png`
}

/**
 * Create a blob from data URL for upload
 */
export const dataUrlToBlob = (dataUrl) => {
  const arr = dataUrl.split(',')
  const mime = arr[0].match(/:(.*?);/)[1]
  const bstr = atob(arr[1])
  let n = bstr.length
  const u8arr = new Uint8Array(n)
  
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n)
  }
  
  return new Blob([u8arr], { type: mime })
}

/**
 * High-quality capture with post-processing
 * Adds subtle vignette and sharpening
 */
export const captureWithEnhancement = async (canvas, options = {}) => {
  const {
    width = 1920,
    height = 1080,
    addVignette = true,
    vignetteStrength = 0.3,
  } = options
  
  return new Promise((resolve) => {
    const tempCanvas = document.createElement('canvas')
    tempCanvas.width = width
    tempCanvas.height = height
    const ctx = tempCanvas.getContext('2d')
    
    // Draw original
    ctx.drawImage(canvas, 0, 0, width, height)
    
    // Add vignette
    if (addVignette) {
      const gradient = ctx.createRadialGradient(
        width / 2, height / 2, 0,
        width / 2, height / 2, Math.max(width, height) / 1.5
      )
      gradient.addColorStop(0, 'rgba(0,0,0,0)')
      gradient.addColorStop(1, `rgba(0,0,0,${vignetteStrength})`)
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, width, height)
    }
    
    resolve(tempCanvas.toDataURL('image/png', 1.0))
  })
}

/**
 * Export settings presets
 */
export const EXPORT_PRESETS = {
  SOCIAL: {
    name: 'Social Media',
    width: 1200,
    height: 1200,
    format: 'png',
  },
  HD: {
    name: 'HD (1080p)',
    width: 1920,
    height: 1080,
    format: 'png',
  },
  '4K': {
    name: '4K',
    width: 3840,
    height: 2160,
    format: 'png',
  },
  THUMBNAIL: {
    name: 'Thumbnail',
    width: 400,
    height: 400,
    format: 'png',
  },
}

export default {
  captureCanvas,
  captureWebGLCanvas,
  downloadImage,
  generateFilename,
  dataUrlToBlob,
  captureWithEnhancement,
  EXPORT_PRESETS,
}
