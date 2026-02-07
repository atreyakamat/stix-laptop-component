/**
 * Stix Motion Configuration
 * 
 * Core philosophy: Calm, weighted, never snappy or robotic
 * Golden rule: Nothing starts or stops instantly
 */

// === SPRING CONFIGURATIONS ===
// Low stiffness + high damping = weighted, no bounce
export const springs = {
  // Default spring for most UI interactions
  default: {
    type: 'spring',
    stiffness: 300,
    damping: 30,
    mass: 1,
  },
  // Softer spring for panels and larger elements
  soft: {
    type: 'spring',
    stiffness: 200,
    damping: 35,
    mass: 1.2,
  },
  // Quick but not snappy - for buttons
  quick: {
    type: 'spring',
    stiffness: 400,
    damping: 28,
    mass: 0.8,
  },
  // Very soft for camera and 3D elements
  gentle: {
    type: 'spring',
    stiffness: 120,
    damping: 25,
    mass: 1.5,
  },
  // For sticker interactions - has weight
  sticker: {
    type: 'spring',
    stiffness: 180,
    damping: 22,
    mass: 1,
  },
  // For settling animations
  settle: {
    type: 'spring',
    stiffness: 250,
    damping: 35,
    mass: 1,
  },
}

// === EASING CURVES ===
// Expo-like ease out - smooth deceleration
export const easings = {
  // Main easing - expo-like feel
  easeOut: [0.22, 1, 0.36, 1],
  // For entering elements
  easeOutQuint: [0.23, 1, 0.32, 1],
  // For exiting elements
  easeInQuint: [0.64, 0, 0.78, 0],
  // Smooth in-out for camera
  easeInOutCubic: [0.65, 0, 0.35, 1],
  // Subtle micro-interactions
  easeOutCubic: [0.33, 1, 0.68, 1],
}

// === DURATION PRESETS ===
export const durations = {
  instant: 0.1,      // Only for opacity snaps
  quick: 0.18,       // Micro-interactions
  default: 0.25,     // Standard UI
  medium: 0.35,      // Panels, modals
  slow: 0.5,         // Page transitions
  camera: 0.7,       // Camera movements
  idle: 3,           // Idle animations cycle
}

// === PAGE TRANSITION VARIANTS ===
export const pageTransition = {
  initial: {
    opacity: 0,
    y: 8,
    scale: 0.98,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: durations.slow,
      ease: easings.easeOut,
    },
  },
  exit: {
    opacity: 0,
    y: -4,
    scale: 0.99,
    transition: {
      duration: durations.default,
      ease: easings.easeInQuint,
    },
  },
}

// === PANEL VARIANTS ===
export const panelVariants = {
  left: {
    initial: { x: -320, opacity: 0 },
    animate: { 
      x: 0, 
      opacity: 1,
      transition: {
        ...springs.soft,
        opacity: { duration: durations.medium, ease: easings.easeOut }
      }
    },
    exit: { 
      x: -320, 
      opacity: 0,
      transition: {
        ...springs.soft,
        opacity: { duration: durations.default, ease: easings.easeInQuint }
      }
    },
  },
  right: {
    initial: { x: 320, opacity: 0 },
    animate: { 
      x: 0, 
      opacity: 1,
      transition: {
        ...springs.soft,
        opacity: { duration: durations.medium, ease: easings.easeOut }
      }
    },
    exit: { 
      x: 320, 
      opacity: 0,
      transition: {
        ...springs.soft,
        opacity: { duration: durations.default, ease: easings.easeInQuint }
      }
    },
  },
}

// === BUTTON INTERACTION CONFIG ===
export const buttonMotion = {
  // Scale on hover
  whileHover: { 
    scale: 1.03,
    transition: springs.quick,
  },
  // Micro press down
  whileTap: { 
    scale: 0.97,
    transition: { 
      type: 'spring',
      stiffness: 500,
      damping: 30,
    },
  },
}

// === STICKER INTERACTION CONFIG ===
export const stickerMotion = {
  // Lift effect on drag start
  dragStart: {
    scale: 1.05,
    z: 10,
    boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
  },
  // Normal resting state
  rest: {
    scale: 1,
    z: 0,
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
  },
  // Hover state
  hover: {
    scale: 1.02,
    z: 2,
    boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
  },
  // Selection glow fade in
  selectGlow: {
    opacity: [0, 0.5],
    transition: { duration: durations.default }
  }
}

// === STAGGER CONTAINER ===
export const staggerContainer = (staggerDelay = 0.05) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.1,
    },
  },
})

export const staggerItem = {
  hidden: { 
    opacity: 0, 
    y: 16,
    scale: 0.95,
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      ...springs.default,
      opacity: { duration: durations.default, ease: easings.easeOut },
    },
  },
}

// === FADE VARIANTS ===
export const fadeIn = {
  initial: { opacity: 0 },
  animate: { 
    opacity: 1,
    transition: { duration: durations.default, ease: easings.easeOut }
  },
  exit: { 
    opacity: 0,
    transition: { duration: durations.quick, ease: easings.easeInQuint }
  },
}

export const fadeInUp = {
  initial: { opacity: 0, y: 16 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: durations.default, 
      ease: easings.easeOut 
    }
  },
  exit: { 
    opacity: 0, 
    y: -8,
    transition: { 
      duration: durations.quick, 
      ease: easings.easeInQuint 
    }
  },
}

export const fadeInScale = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { 
    opacity: 1, 
    scale: 1,
    transition: springs.default,
  },
  exit: { 
    opacity: 0, 
    scale: 0.98,
    transition: { duration: durations.quick }
  },
}

// === MODAL VARIANTS ===
export const modalOverlay = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: durations.default } },
  exit: { opacity: 0, transition: { duration: durations.quick } },
}

export const modalContent = {
  initial: { opacity: 0, scale: 0.95, y: 20 },
  animate: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: springs.default,
  },
  exit: { 
    opacity: 0, 
    scale: 0.97, 
    y: 10,
    transition: { duration: durations.default }
  },
}

// === TOOLTIP/POPOVER ===
export const tooltip = {
  initial: { opacity: 0, scale: 0.9, y: 4 },
  animate: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { duration: durations.quick, ease: easings.easeOut }
  },
  exit: { 
    opacity: 0, 
    scale: 0.95,
    transition: { duration: 0.1 }
  },
}

// === 3D ANIMATION HELPERS ===
// Smooth lerp factor for Three.js
export const lerpFactors = {
  instant: 0.3,
  fast: 0.15,
  default: 0.08,
  slow: 0.04,
  verySlow: 0.02,
}

// Camera animation configs
export const cameraConfig = {
  orbitDamping: 0.05,    // OrbitControls damping
  orbitSpeed: 0.5,       // Rotation speed
  zoomSpeed: 0.8,        // Zoom speed
  resetDuration: 0.7,    // Reset animation duration (seconds)
}

// Idle animation configs
export const idleConfig = {
  floatAmplitude: 0.015,   // Laptop float height
  floatSpeed: 0.4,         // Float cycle speed
  breatheAmplitude: 0.02,  // Shadow breathe
  breatheSpeed: 0.3,       // Shadow cycle speed
  lightShiftAngle: 0.1,    // Light angle shift
  lightShiftSpeed: 0.2,    // Light cycle speed
}

// === INTERACTION STATE HELPERS ===
export const interactionStates = {
  idle: 'idle',
  hover: 'hover',
  active: 'active',
  dragging: 'dragging',
  disabled: 'disabled',
}

// === SLIDER RESISTANCE ===
// Apply resistance near min/max bounds
export const applyResistance = (value, min, max, resistanceZone = 0.1) => {
  const range = max - min
  const resistanceStart = min + range * resistanceZone
  const resistanceEnd = max - range * resistanceZone
  
  if (value < resistanceStart) {
    const factor = (resistanceStart - value) / (resistanceStart - min)
    return value + (resistanceStart - value) * factor * 0.5
  }
  if (value > resistanceEnd) {
    const factor = (value - resistanceEnd) / (max - resistanceEnd)
    return value - (value - resistanceEnd) * factor * 0.5
  }
  return value
}

// === CSS VARIABLE HELPERS ===
export const cssVars = {
  '--motion-duration-quick': `${durations.quick}s`,
  '--motion-duration-default': `${durations.default}s`,
  '--motion-duration-medium': `${durations.medium}s`,
  '--motion-duration-slow': `${durations.slow}s`,
  '--motion-ease': `cubic-bezier(${easings.easeOut.join(',')})`,
}
