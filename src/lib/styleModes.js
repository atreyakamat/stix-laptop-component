// Style Modes System
// Provides preset placement behaviors for different creative styles

export const STYLE_MODES = {
  MINIMAL: 'minimal',
  CHAOS: 'chaos',
  SYMMETRY: 'symmetry',
  CREATOR: 'creator',
}

// Style mode configurations
export const styleModeConfigs = {
  [STYLE_MODES.MINIMAL]: {
    id: STYLE_MODES.MINIMAL,
    name: 'Minimal',
    description: 'Clean, centered, calm',
    icon: '○', // Will use Lucide icons in UI
    settings: {
      rotationBias: 0, // No rotation
      rotationVariance: 0,
      scaleDefault: 0.4,
      scaleVariance: 0,
      magneticStrength: 1.2, // Stronger snapping
      preferredZones: ['center', 'top-center', 'bottom-center'],
      maxStickers: 3,
      spacingMultiplier: 1.5, // More space between stickers
      allowOverlap: false,
    },
  },
  
  [STYLE_MODES.CHAOS]: {
    id: STYLE_MODES.CHAOS,
    name: 'Chaos',
    description: 'Angled, stacked, expressive',
    icon: '◇',
    settings: {
      rotationBias: 0,
      rotationVariance: 25, // Random rotation up to ±25°
      scaleDefault: 0.5,
      scaleVariance: 0.2, // Varied sizes
      magneticStrength: 0.3, // Weak snapping
      preferredZones: [], // No preference
      maxStickers: 20,
      spacingMultiplier: 0.5, // Allow closeness
      allowOverlap: true,
    },
  },
  
  [STYLE_MODES.SYMMETRY]: {
    id: STYLE_MODES.SYMMETRY,
    name: 'Symmetry',
    description: 'Balanced, harmonious',
    icon: '◈',
    settings: {
      rotationBias: 0,
      rotationVariance: 0,
      scaleDefault: 0.45,
      scaleVariance: 0,
      magneticStrength: 1.0,
      preferredZones: ['center', 'top-left', 'top-right', 'bottom-left', 'bottom-right'],
      maxStickers: 8,
      spacingMultiplier: 1.2,
      allowOverlap: false,
      mirrorMode: true, // Mirror placements
    },
  },
  
  [STYLE_MODES.CREATOR]: {
    id: STYLE_MODES.CREATOR,
    name: 'Creator',
    description: 'Rule-of-thirds layout',
    icon: '▦',
    settings: {
      rotationBias: 0,
      rotationVariance: 10,
      scaleDefault: 0.5,
      scaleVariance: 0.1,
      magneticStrength: 0.8,
      preferredZones: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
      maxStickers: 12,
      spacingMultiplier: 1.0,
      allowOverlap: false,
      showGrid: true, // Show rule-of-thirds grid
    },
  },
}

// Get style mode config
export const getStyleMode = (mode) => {
  return styleModeConfigs[mode] || styleModeConfigs[STYLE_MODES.MINIMAL]
}

// Apply style mode settings to a sticker
export const applyStyleToSticker = (sticker, mode, existingStickers = []) => {
  const config = getStyleMode(mode)
  const { settings } = config
  
  // Calculate rotation with variance
  const rotation = settings.rotationBias + 
    (Math.random() - 0.5) * 2 * settings.rotationVariance
  
  // Calculate scale with variance
  const scale = settings.scaleDefault + 
    (Math.random() - 0.5) * 2 * settings.scaleVariance
  
  return {
    ...sticker,
    rotation: [0, 0, rotation],
    scale: Math.max(0.2, Math.min(1.5, scale)),
  }
}

// Generate suggested positions based on style mode
export const getSuggestedPositions = (mode, laptopDimensions, existingStickers = []) => {
  const config = getStyleMode(mode)
  const { width, height } = laptopDimensions
  const halfW = width / 2
  const halfH = height / 2
  
  const positions = []
  
  // Rule of thirds grid
  const thirdW = width / 3
  const thirdH = height / 3
  
  switch (mode) {
    case STYLE_MODES.MINIMAL:
      positions.push({ x: 0, z: 0 }) // Center only
      break
      
    case STYLE_MODES.CHAOS:
      // Random positions across surface
      for (let i = 0; i < 6; i++) {
        positions.push({
          x: (Math.random() - 0.5) * width * 0.8,
          z: (Math.random() - 0.5) * height * 0.8,
        })
      }
      break
      
    case STYLE_MODES.SYMMETRY:
      // Symmetric pairs
      positions.push(
        { x: -halfW + 0.3, z: -halfH + 0.3 },
        { x: halfW - 0.3, z: -halfH + 0.3 },
        { x: -halfW + 0.3, z: halfH - 0.3 },
        { x: halfW - 0.3, z: halfH - 0.3 },
        { x: 0, z: 0 },
      )
      break
      
    case STYLE_MODES.CREATOR:
      // Rule of thirds intersections
      positions.push(
        { x: -thirdW / 2, z: -thirdH / 2 },
        { x: thirdW / 2, z: -thirdH / 2 },
        { x: -thirdW / 2, z: thirdH / 2 },
        { x: thirdW / 2, z: thirdH / 2 },
      )
      break
  }
  
  return positions
}

// Check if new sticker placement is valid for style mode
export const validatePlacement = (position, mode, existingStickers = [], laptopDimensions) => {
  const config = getStyleMode(mode)
  const { settings } = config
  
  // Check max stickers
  if (existingStickers.length >= settings.maxStickers) {
    return { valid: false, reason: 'Maximum stickers reached for this style' }
  }
  
  // Check overlap
  if (!settings.allowOverlap) {
    const minDistance = 0.3 * settings.spacingMultiplier
    
    for (const sticker of existingStickers) {
      const dx = position.x - sticker.position[0]
      const dz = position.z - sticker.position[2]
      const distance = Math.sqrt(dx * dx + dz * dz)
      
      if (distance < minDistance) {
        return { valid: false, reason: 'Too close to another sticker' }
      }
    }
  }
  
  return { valid: true }
}

export default {
  STYLE_MODES,
  styleModeConfigs,
  getStyleMode,
  applyStyleToSticker,
  getSuggestedPositions,
  validatePlacement,
}
