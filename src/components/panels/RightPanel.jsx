import { motion, AnimatePresence } from 'framer-motion'
import { usePreviewStore } from '../../stores'
import { buttonMotion, springs, fadeInUp, staggerContainer, staggerItem } from '../../lib/motion'
import { 
  Trash2, RotateCw, Maximize2, Move, Layers, 
  ChevronUp, ChevronDown, Copy, Eye, Magnet, SplitSquareVertical
} from 'lucide-react'
import StyleModeSelector from './StyleModeSelector'
import LightingPresetSelector from './LightingPresetSelector'

const RightPanel = () => {
  const { 
    placedStickers, 
    activeStickerId, 
    setActiveSticker, 
    updatePlacedSticker, 
    removePlacedSticker,
    getActiveSticker,
    magneticEnabled,
    toggleMagnetic,
    showBeforeAfter,
    toggleBeforeAfter,
    bringToFront,
    sendToBack
  } = usePreviewStore()

  const activeSticker = getActiveSticker()

  const handleScaleChange = (value) => {
    if (activeSticker) {
      updatePlacedSticker(activeSticker.id, { scale: value })
    }
  }

  const handleRotationChange = (value) => {
    if (activeSticker) {
      updatePlacedSticker(activeSticker.id, { 
        rotation: [0, 0, value] 
      })
    }
  }

  const handleDelete = () => {
    if (activeSticker) {
      removePlacedSticker(activeSticker.id)
    }
  }

  const handleDuplicate = () => {
    if (activeSticker) {
      const { addPlacedSticker } = usePreviewStore.getState()
      addPlacedSticker({
        id: activeSticker.stickerId,
        src: activeSticker.src
      })
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="h-full panel flex flex-col"
    >
      {/* Header */}
      <div className="p-4 border-b border-zinc-800/50">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <Layers className="w-4 h-4 text-blue-400" />
          Sticker Controls
        </h3>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeSticker ? (
            <motion.div 
              key="active-sticker"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="p-4 space-y-6"
            >
              {/* Preview */}
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={springs.default}
                className="aspect-square w-full max-w-[120px] mx-auto rounded-xl bg-zinc-800/50 border border-zinc-700/50 overflow-hidden"
              >
                <img
                  src={activeSticker.src}
                  alt="Selected sticker"
                  className="w-full h-full object-contain p-3"
                />
              </motion.div>

              {/* Scale Control */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm text-zinc-400 flex items-center gap-2">
                    <Maximize2 className="w-4 h-4" />
                    Scale
                  </label>
                  <motion.span 
                    key={activeSticker.scale}
                    initial={{ scale: 1.2, color: '#60a5fa' }}
                    animate={{ scale: 1, color: '#ffffff' }}
                    className="text-sm font-mono"
                  >
                    {Math.round(activeSticker.scale * 100)}%
                  </motion.span>
                </div>
                <input
                  type="range"
                  min="0.2"
                  max="2"
                  step="0.05"
                  value={activeSticker.scale}
                  onChange={(e) => handleScaleChange(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-zinc-600 mt-1">
                  <span>20%</span>
                  <span>200%</span>
                </div>
              </motion.div>

              {/* Rotation Control */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm text-zinc-400 flex items-center gap-2">
                    <RotateCw className="w-4 h-4" />
                    Rotation
                  </label>
                  <motion.span 
                    key={activeSticker.rotation[2]}
                    initial={{ scale: 1.2, color: '#60a5fa' }}
                    animate={{ scale: 1, color: '#ffffff' }}
                    className="text-sm font-mono"
                  >
                    {Math.round(activeSticker.rotation[2] || 0)}°
                  </motion.span>
                </div>
                <input
                  type="range"
                  min="-180"
                  max="180"
                  step="5"
                  value={activeSticker.rotation[2] || 0}
                  onChange={(e) => handleRotationChange(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-zinc-600 mt-1">
                  <span>-180°</span>
                  <span>0°</span>
                  <span>180°</span>
                </div>
              </motion.div>

              {/* Quick Actions */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="grid grid-cols-2 gap-2"
              >
                <motion.button
                  {...buttonMotion}
                  onClick={handleDuplicate}
                  className="py-3 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <Copy className="w-4 h-4" />
                  Duplicate
                </motion.button>
                <motion.button
                  {...buttonMotion}
                  onClick={handleDelete}
                  className="py-3 px-4 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </motion.button>
              </motion.div>

              {/* Z-Index Controls */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 }}
                className="grid grid-cols-2 gap-2"
              >
                <motion.button
                  {...buttonMotion}
                  onClick={() => bringToFront(activeSticker.id)}
                  className="py-2 px-3 rounded-lg bg-zinc-800/50 hover:bg-zinc-700/50 text-zinc-400 text-xs font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <ChevronUp className="w-3 h-3" />
                  Bring Front
                </motion.button>
                <motion.button
                  {...buttonMotion}
                  onClick={() => sendToBack(activeSticker.id)}
                  className="py-2 px-3 rounded-lg bg-zinc-800/50 hover:bg-zinc-700/50 text-zinc-400 text-xs font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <ChevronDown className="w-3 h-3" />
                  Send Back
                </motion.button>
              </motion.div>

              {/* Position Info */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="p-3 rounded-xl bg-zinc-800/30 border border-zinc-800"
              >
                <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
                  <Move className="w-3 h-3" />
                  Position
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                  <div className="text-center">
                    <span className="text-zinc-500">X</span>
                    <div className="text-white">{activeSticker.position[0].toFixed(2)}</div>
                  </div>
                  <div className="text-center">
                    <span className="text-zinc-500">Y</span>
                    <div className="text-white">{activeSticker.position[1].toFixed(2)}</div>
                  </div>
                  <div className="text-center">
                    <span className="text-zinc-500">Z</span>
                    <div className="text-white">{activeSticker.position[2].toFixed(2)}</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div 
              key="no-sticker"
              {...fadeInUp}
              className="p-4"
            >
              <div className="text-center py-12">
                <Eye className="w-12 h-12 text-zinc-700 mx-auto mb-3" />
                <p className="text-zinc-500 text-sm">No sticker selected</p>
                <p className="text-zinc-600 text-xs mt-1">
                  Click on a sticker to edit it
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scene Settings */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="border-t border-zinc-800/50 p-4 space-y-6"
        >
          {/* Style Mode Selector */}
          <StyleModeSelector />
          
          {/* Lighting Preset Selector */}
          <LightingPresetSelector />
          
          {/* Toggle Controls */}
          <div className="space-y-3">
            <p className="text-xs text-zinc-500 uppercase tracking-wider">Options</p>
            
            {/* Magnetic Zones Toggle */}
            <motion.button
              {...buttonMotion}
              onClick={toggleMagnetic}
              className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
                magneticEnabled 
                  ? 'bg-blue-500/20 border border-blue-500/30' 
                  : 'bg-zinc-800/50 border border-zinc-700/50'
              }`}
            >
              <div className="flex items-center gap-2">
                <Magnet className={`w-4 h-4 ${magneticEnabled ? 'text-blue-400' : 'text-zinc-400'}`} />
                <span className={`text-sm ${magneticEnabled ? 'text-white' : 'text-zinc-300'}`}>
                  Magnetic Snap
                </span>
              </div>
              <div className={`w-10 h-6 rounded-full transition-colors ${
                magneticEnabled ? 'bg-blue-500' : 'bg-zinc-700'
              }`}>
                <motion.div 
                  animate={{ x: magneticEnabled ? 16 : 2 }}
                  className="w-5 h-5 mt-0.5 rounded-full bg-white shadow"
                />
              </div>
            </motion.button>
            
            {/* Before/After Toggle */}
            <motion.button
              {...buttonMotion}
              onClick={toggleBeforeAfter}
              className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
                showBeforeAfter 
                  ? 'bg-blue-500/20 border border-blue-500/30' 
                  : 'bg-zinc-800/50 border border-zinc-700/50'
              }`}
            >
              <div className="flex items-center gap-2">
                <SplitSquareVertical className={`w-4 h-4 ${showBeforeAfter ? 'text-blue-400' : 'text-zinc-400'}`} />
                <span className={`text-sm ${showBeforeAfter ? 'text-white' : 'text-zinc-300'}`}>
                  Before / After
                </span>
              </div>
              <div className={`w-10 h-6 rounded-full transition-colors ${
                showBeforeAfter ? 'bg-blue-500' : 'bg-zinc-700'
              }`}>
                <motion.div 
                  animate={{ x: showBeforeAfter ? 16 : 2 }}
                  className="w-5 h-5 mt-0.5 rounded-full bg-white shadow"
                />
              </div>
            </motion.button>
          </div>
        </motion.div>

        {/* Placed Stickers List */}
        <AnimatePresence>
          {placedStickers.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="border-t border-zinc-800/50 p-4"
            >
              <h4 className="text-xs text-zinc-500 uppercase tracking-wider mb-3">
                Placed Stickers ({placedStickers.length})
              </h4>
              <motion.div 
                variants={staggerContainer(0.03)}
                initial="hidden"
                animate="visible"
                className="space-y-1"
              >
                {[...placedStickers].sort((a, b) => (b.zIndex || 0) - (a.zIndex || 0)).map((sticker, index) => (
                  <motion.button
                    key={sticker.id}
                    variants={staggerItem}
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveSticker(sticker.id)}
                    className={`w-full p-2 rounded-lg flex items-center gap-3 transition-colors ${
                      activeStickerId === sticker.id
                        ? 'bg-blue-500/20 border border-blue-500/30'
                        : 'bg-zinc-800/30 border border-transparent hover:bg-zinc-800/50'
                    }`}
                  >
                    <div className="w-8 h-8 rounded bg-zinc-800 overflow-hidden flex-shrink-0">
                      <img
                        src={sticker.src}
                        alt=""
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="text-sm text-white">Sticker {index + 1}</div>
                      <div className="text-xs text-zinc-500">
                        {Math.round(sticker.scale * 100)}% • {Math.round(sticker.rotation[2] || 0)}°
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.stopPropagation()
                        removePlacedSticker(sticker.id)
                      }}
                      className="p-1 rounded text-zinc-500 hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </motion.button>
                  </motion.button>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default RightPanel
