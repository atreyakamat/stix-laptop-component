// Magnetic Zones System
// Provides invisible snap zones for intuitive sticker placement

/**
 * Magnetic zone types and their properties
 * strength: 0-1 (how strongly it pulls)
 * radius: area of influence
 */

export const ZONE_TYPES = {
  CENTER: 'center',
  TOP_LEFT: 'top-left',
  TOP_RIGHT: 'top-right',
  BOTTOM_LEFT: 'bottom-left',
  BOTTOM_RIGHT: 'bottom-right',
  TOP_CENTER: 'top-center',
  BOTTOM_CENTER: 'bottom-center',
  LEFT_CENTER: 'left-center',
  RIGHT_CENTER: 'right-center',
  LOGO_SAFE: 'logo-safe', // Avoid Apple logo area
}

// Generate magnetic zones based on laptop dimensions
export const generateMagneticZones = (laptopDimensions) => {
  const { width, height } = laptopDimensions
  const halfW = width / 2
  const halfH = height / 2
  
  // Padding from edges
  const edgePadding = 0.15
  const cornerOffset = 0.25
  
  return [
    // Center - strongest
    {
      id: ZONE_TYPES.CENTER,
      position: [0, 0],
      strength: 0.8,
      radius: 0.35,
      label: 'Center',
    },
    // Top-left
    {
      id: ZONE_TYPES.TOP_LEFT,
      position: [-halfW + cornerOffset, -halfH + cornerOffset],
      strength: 0.6,
      radius: 0.25,
      label: 'Top Left',
    },
    // Top-right
    {
      id: ZONE_TYPES.TOP_RIGHT,
      position: [halfW - cornerOffset, -halfH + cornerOffset],
      strength: 0.6,
      radius: 0.25,
      label: 'Top Right',
    },
    // Bottom-left
    {
      id: ZONE_TYPES.BOTTOM_LEFT,
      position: [-halfW + cornerOffset, halfH - cornerOffset],
      strength: 0.6,
      radius: 0.25,
      label: 'Bottom Left',
    },
    // Bottom-right
    {
      id: ZONE_TYPES.BOTTOM_RIGHT,
      position: [halfW - cornerOffset, halfH - cornerOffset],
      strength: 0.6,
      radius: 0.25,
      label: 'Bottom Right',
    },
    // Top center
    {
      id: ZONE_TYPES.TOP_CENTER,
      position: [0, -halfH + edgePadding],
      strength: 0.5,
      radius: 0.2,
      label: 'Top',
    },
    // Bottom center
    {
      id: ZONE_TYPES.BOTTOM_CENTER,
      position: [0, halfH - edgePadding],
      strength: 0.5,
      radius: 0.2,
      label: 'Bottom',
    },
    // Logo safe zone (center-upper area to avoid)
    {
      id: ZONE_TYPES.LOGO_SAFE,
      position: [0, -0.2],
      strength: -0.3, // Negative = repel
      radius: 0.4,
      label: 'Logo Area',
      isAvoid: true,
    },
  ]
}

// Calculate magnetic pull for a position
export const calculateMagneticPull = (position, zones, enabled = true) => {
  if (!enabled) return { x: 0, z: 0, strength: 0, nearestZone: null }
  
  let totalPullX = 0
  let totalPullZ = 0
  let nearestZone = null
  let nearestDistance = Infinity
  
  zones.forEach(zone => {
    const dx = zone.position[0] - position.x
    const dz = zone.position[1] - position.z
    const distance = Math.sqrt(dx * dx + dz * dz)
    
    if (distance < zone.radius) {
      // Within influence radius
      const normalizedDist = distance / zone.radius
      const falloff = 1 - normalizedDist // Linear falloff
      const pull = zone.strength * falloff * falloff // Quadratic for smooth feel
      
      if (!zone.isAvoid) {
        totalPullX += dx * pull
        totalPullZ += dz * pull
      }
      
      if (distance < nearestDistance && !zone.isAvoid) {
        nearestDistance = distance
        nearestZone = zone
      }
    }
  })
  
  // Cap maximum pull strength for gentle feel
  const maxPull = 0.08
  const pullMag = Math.sqrt(totalPullX * totalPullX + totalPullZ * totalPullZ)
  
  if (pullMag > maxPull) {
    const scale = maxPull / pullMag
    totalPullX *= scale
    totalPullZ *= scale
  }
  
  return {
    x: totalPullX,
    z: totalPullZ,
    strength: pullMag,
    nearestZone,
  }
}

// Check if position is snapped to a zone
export const isSnappedToZone = (position, zones, threshold = 0.1) => {
  for (const zone of zones) {
    if (zone.isAvoid) continue
    
    const dx = zone.position[0] - position.x
    const dz = zone.position[1] - position.z
    const distance = Math.sqrt(dx * dx + dz * dz)
    
    if (distance < threshold) {
      return zone
    }
  }
  return null
}

// Get snap position for a zone
export const getSnapPosition = (zone) => {
  return { x: zone.position[0], z: zone.position[1] }
}

export default {
  ZONE_TYPES,
  generateMagneticZones,
  calculateMagneticPull,
  isSnappedToZone,
  getSnapPosition,
}
