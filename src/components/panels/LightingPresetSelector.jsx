import { motion } from 'framer-motion'
import { usePreviewStore } from '../../stores'
import { LIGHTING_PRESETS, lightingPresetConfigs } from '../../lib/lightingPresets'
import { buttonMotion, staggerContainer, staggerItem } from '../../lib/motion'
import { Sun, Lamp, Coffee, Moon, CloudSun } from 'lucide-react'

const lightingIcons = {
  [LIGHTING_PRESETS.STUDIO]: Sun,
  [LIGHTING_PRESETS.DESK]: Lamp,
  [LIGHTING_PRESETS.COFFEE_SHOP]: Coffee,
  [LIGHTING_PRESETS.NIGHT]: Moon,
  [LIGHTING_PRESETS.OUTDOOR]: CloudSun,
}

/**
 * LightingPresetSelector - Lets users choose lighting environment presets
 */
const LightingPresetSelector = () => {
  const { lightingPreset, setLightingPreset } = usePreviewStore()
  
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-xs text-zinc-500 uppercase tracking-wider">Lighting</p>
      </div>
      
      <motion.div 
        variants={staggerContainer(0.04)}
        initial="hidden"
        animate="visible"
        className="flex flex-wrap gap-2"
      >
        {Object.values(LIGHTING_PRESETS).map((preset) => {
          const config = lightingPresetConfigs[preset]
          const Icon = lightingIcons[preset]
          const isActive = lightingPreset === preset
          
          return (
            <motion.button
              key={preset}
              variants={staggerItem}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLightingPreset(preset)}
              className={`relative flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                isActive
                  ? 'bg-blue-500/20 border border-blue-500/50 text-blue-300'
                  : 'bg-zinc-800/50 border border-zinc-700/50 text-zinc-400 hover:text-white hover:border-zinc-600'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-xs font-medium">{config.name}</span>
              
              {isActive && (
                <motion.div
                  layoutId="lightingPresetIndicator"
                  className="absolute inset-0 rounded-lg border-2 border-blue-500/20 pointer-events-none"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          )
        })}
      </motion.div>
    </div>
  )
}

export default LightingPresetSelector
