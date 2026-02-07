import { motion } from 'framer-motion'
import { usePreviewStore } from '../../stores'
import { STYLE_MODES, styleModeConfigs } from '../../lib/styleModes'
import { buttonMotion, staggerContainer, staggerItem } from '../../lib/motion'
import { Circle, Diamond, Square, Grid3X3 } from 'lucide-react'

const styleIcons = {
  [STYLE_MODES.MINIMAL]: Circle,
  [STYLE_MODES.CHAOS]: Diamond,
  [STYLE_MODES.SYMMETRY]: Square,
  [STYLE_MODES.CREATOR]: Grid3X3,
}

/**
 * StyleModeSelector - Lets users choose placement style presets
 */
const StyleModeSelector = () => {
  const { styleMode, setStyleMode } = usePreviewStore()
  
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-xs text-zinc-500 uppercase tracking-wider">Style Mode</p>
      </div>
      
      <motion.div 
        variants={staggerContainer(0.05)}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 gap-2"
      >
        {Object.values(STYLE_MODES).map((mode) => {
          const config = styleModeConfigs[mode]
          const Icon = styleIcons[mode]
          const isActive = styleMode === mode
          
          return (
            <motion.button
              key={mode}
              variants={staggerItem}
              {...buttonMotion}
              onClick={() => setStyleMode(mode)}
              className={`relative p-3 rounded-xl text-left transition-all ${
                isActive
                  ? 'bg-blue-500/20 border border-blue-500/50'
                  : 'bg-zinc-800/50 border border-zinc-700/50 hover:border-zinc-600'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-zinc-400'}`} />
                <span className={`text-sm font-medium ${isActive ? 'text-white' : 'text-zinc-300'}`}>
                  {config.name}
                </span>
              </div>
              <p className="text-xs text-zinc-500 leading-tight">
                {config.description}
              </p>
              
              {isActive && (
                <motion.div
                  layoutId="styleModeIndicator"
                  className="absolute inset-0 rounded-xl border-2 border-blue-500/30 pointer-events-none"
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

export default StyleModeSelector
