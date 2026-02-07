// Lighting Presets System
// Provides real-world lighting environments for realistic previews

export const LIGHTING_PRESETS = {
  STUDIO: 'studio',
  DESK: 'desk',
  COFFEE_SHOP: 'coffee-shop',
  NIGHT: 'night',
  OUTDOOR: 'outdoor',
}

export const lightingPresetConfigs = {
  [LIGHTING_PRESETS.STUDIO]: {
    id: LIGHTING_PRESETS.STUDIO,
    name: 'Studio',
    description: 'Professional soft lighting',
    icon: '◐',
    environment: 'studio',
    settings: {
      // Ambient
      ambientIntensity: 0.5,
      ambientColor: '#ffffff',
      
      // Key light (main)
      keyLightIntensity: 1.2,
      keyLightColor: '#fffdf7',
      keyLightPosition: [5, 8, 5],
      
      // Fill light
      fillLightIntensity: 0.4,
      fillLightColor: '#e8f0ff',
      fillLightPosition: [-5, 5, -5],
      
      // Rim light
      rimLightIntensity: 0.3,
      rimLightColor: '#ffffff',
      rimLightPosition: [0, 5, -8],
      
      // Shadows
      shadowOpacity: 0.4,
      shadowBlur: 2.5,
      shadowColor: '#000000',
      
      // Environment
      envMapIntensity: 0.8,
      
      // Background
      backgroundColor: '#09090b',
      backgroundGradient: ['#0a0a0c', '#111114'],
    },
  },
  
  [LIGHTING_PRESETS.DESK]: {
    id: LIGHTING_PRESETS.DESK,
    name: 'Desk Light',
    description: 'Warm office ambiance',
    icon: '◑',
    environment: 'apartment',
    settings: {
      ambientIntensity: 0.3,
      ambientColor: '#fff5e6',
      
      keyLightIntensity: 1.0,
      keyLightColor: '#ffcc80',
      keyLightPosition: [3, 6, 2],
      
      fillLightIntensity: 0.2,
      fillLightColor: '#b4d4ff',
      fillLightPosition: [-4, 4, -3],
      
      rimLightIntensity: 0.15,
      rimLightColor: '#ffeedd',
      rimLightPosition: [0, 3, -6],
      
      shadowOpacity: 0.5,
      shadowBlur: 3,
      shadowColor: '#1a1510',
      
      envMapIntensity: 0.5,
      
      backgroundColor: '#0f0d0a',
      backgroundGradient: ['#0f0d0a', '#1a1612'],
    },
  },
  
  [LIGHTING_PRESETS.COFFEE_SHOP]: {
    id: LIGHTING_PRESETS.COFFEE_SHOP,
    name: 'Coffee Shop',
    description: 'Cozy warm tones',
    icon: '◒',
    environment: 'city',
    settings: {
      ambientIntensity: 0.35,
      ambientColor: '#ffedcc',
      
      keyLightIntensity: 0.9,
      keyLightColor: '#ffa64d',
      keyLightPosition: [4, 5, 3],
      
      fillLightIntensity: 0.25,
      fillLightColor: '#ffe0b3',
      fillLightPosition: [-3, 4, -2],
      
      rimLightIntensity: 0.2,
      rimLightColor: '#ff9933',
      rimLightPosition: [-2, 4, -5],
      
      shadowOpacity: 0.55,
      shadowBlur: 3.5,
      shadowColor: '#2a1f10',
      
      envMapIntensity: 0.4,
      
      backgroundColor: '#100c08',
      backgroundGradient: ['#100c08', '#1f1610'],
    },
  },
  
  [LIGHTING_PRESETS.NIGHT]: {
    id: LIGHTING_PRESETS.NIGHT,
    name: 'Night Mode',
    description: 'Cool blue accent',
    icon: '◓',
    environment: 'night',
    settings: {
      ambientIntensity: 0.15,
      ambientColor: '#4d79ff',
      
      keyLightIntensity: 0.6,
      keyLightColor: '#99b3ff',
      keyLightPosition: [4, 6, 4],
      
      fillLightIntensity: 0.2,
      fillLightColor: '#6699ff',
      fillLightPosition: [-4, 4, -4],
      
      rimLightIntensity: 0.4,
      rimLightColor: '#3366ff',
      rimLightPosition: [0, 4, -6],
      
      shadowOpacity: 0.65,
      shadowBlur: 4,
      shadowColor: '#000510',
      
      envMapIntensity: 0.3,
      
      backgroundColor: '#030508',
      backgroundGradient: ['#030508', '#0a0f1a'],
    },
  },
  
  [LIGHTING_PRESETS.OUTDOOR]: {
    id: LIGHTING_PRESETS.OUTDOOR,
    name: 'Outdoor',
    description: 'Natural daylight',
    icon: '◔',
    environment: 'sunset',
    settings: {
      ambientIntensity: 0.6,
      ambientColor: '#e6f0ff',
      
      keyLightIntensity: 1.4,
      keyLightColor: '#fffef5',
      keyLightPosition: [8, 10, 6],
      
      fillLightIntensity: 0.5,
      fillLightColor: '#cce0ff',
      fillLightPosition: [-6, 6, -4],
      
      rimLightIntensity: 0.2,
      rimLightColor: '#fff5e6',
      rimLightPosition: [-3, 5, -8],
      
      shadowOpacity: 0.35,
      shadowBlur: 2,
      shadowColor: '#0a1520',
      
      envMapIntensity: 1.0,
      
      backgroundColor: '#0c0e12',
      backgroundGradient: ['#0c0e12', '#161a22'],
    },
  },
}

// Get lighting preset config
export const getLightingPreset = (preset) => {
  return lightingPresetConfigs[preset] || lightingPresetConfigs[LIGHTING_PRESETS.STUDIO]
}

// Interpolate between two lighting configs for smooth transitions
export const interpolateLighting = (from, to, progress) => {
  const fromSettings = from.settings
  const toSettings = to.settings
  
  const lerp = (a, b, t) => a + (b - a) * t
  
  const lerpColor = (colorA, colorB, t) => {
    const a = parseInt(colorA.slice(1), 16)
    const b = parseInt(colorB.slice(1), 16)
    
    const rA = (a >> 16) & 255
    const gA = (a >> 8) & 255
    const bA = a & 255
    
    const rB = (b >> 16) & 255
    const gB = (b >> 8) & 255
    const bB = b & 255
    
    const r = Math.round(lerp(rA, rB, t))
    const g = Math.round(lerp(gA, gB, t))
    const bl = Math.round(lerp(bA, bB, t))
    
    return `#${((r << 16) | (g << 8) | bl).toString(16).padStart(6, '0')}`
  }
  
  const lerpVector = (a, b, t) => a.map((v, i) => lerp(v, b[i], t))
  
  return {
    ambientIntensity: lerp(fromSettings.ambientIntensity, toSettings.ambientIntensity, progress),
    ambientColor: lerpColor(fromSettings.ambientColor, toSettings.ambientColor, progress),
    keyLightIntensity: lerp(fromSettings.keyLightIntensity, toSettings.keyLightIntensity, progress),
    keyLightColor: lerpColor(fromSettings.keyLightColor, toSettings.keyLightColor, progress),
    keyLightPosition: lerpVector(fromSettings.keyLightPosition, toSettings.keyLightPosition, progress),
    fillLightIntensity: lerp(fromSettings.fillLightIntensity, toSettings.fillLightIntensity, progress),
    fillLightColor: lerpColor(fromSettings.fillLightColor, toSettings.fillLightColor, progress),
    shadowOpacity: lerp(fromSettings.shadowOpacity, toSettings.shadowOpacity, progress),
    shadowBlur: lerp(fromSettings.shadowBlur, toSettings.shadowBlur, progress),
    envMapIntensity: lerp(fromSettings.envMapIntensity, toSettings.envMapIntensity, progress),
  }
}

export default {
  LIGHTING_PRESETS,
  lightingPresetConfigs,
  getLightingPreset,
  interpolateLighting,
}
