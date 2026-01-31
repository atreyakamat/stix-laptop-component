import { useState, useRef, useCallback } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { RotateCw, Maximize2, Upload, Trash2, Image, Plus } from 'lucide-react'

const laptopSizes = [
  { label: '13"', width: 300, height: 188 },
  { label: '14"', width: 340, height: 213 },
  { label: '15.6"', width: 400, height: 250 },
  { label: '16"', width: 440, height: 275 }
]

const InteractivePreview = () => {
  const [selectedSize, setSelectedSize] = useState(1)
  const [stickers, setStickers] = useState([])
  const [activeSticker, setActiveSticker] = useState(null)
  const [stickerScale, setStickerScale] = useState(1)
  const [stickerRotation, setStickerRotation] = useState(0)
  const constraintsRef = useRef(null)
  const fileInputRef = useRef(null)
  
  const laptop = laptopSizes[selectedSize]

  const handleFileUpload = useCallback((e) => {
    const files = Array.from(e.target.files)
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader()
        reader.onload = (event) => {
          const newSticker = {
            id: Date.now() + Math.random(),
            src: event.target.result,
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0
          }
          setStickers(prev => [...prev, newSticker])
          setActiveSticker(newSticker.id)
        }
        reader.readAsDataURL(file)
      }
    })
    e.target.value = ''
  }, [])

  const handleRotate = () => {
    if (activeSticker) {
      setStickers(prev => prev.map(s => 
        s.id === activeSticker 
          ? { ...s, rotation: s.rotation + 45 }
          : s
      ))
      setStickerRotation(prev => prev + 45)
    }
  }

  const handleScaleChange = (e) => {
    const newScale = parseFloat(e.target.value)
    setStickerScale(newScale)
    if (activeSticker) {
      setStickers(prev => prev.map(s => 
        s.id === activeSticker 
          ? { ...s, scale: newScale }
          : s
      ))
    }
  }

  const handleDeleteSticker = () => {
    if (activeSticker) {
      setStickers(prev => prev.filter(s => s.id !== activeSticker))
      setActiveSticker(null)
    }
  }

  const handleStickerClick = (stickerId) => {
    setActiveSticker(stickerId)
    const sticker = stickers.find(s => s.id === stickerId)
    if (sticker) {
      setStickerScale(sticker.scale)
      setStickerRotation(sticker.rotation)
    }
  }

  return (
    <section id="preview" className="py-32 px-4 bg-[#09090b] relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-blue-400 tracking-wider uppercase mb-4 block">
            Interactive Preview
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Try It Yourself
          </h2>
          <p className="text-lg text-zinc-400 max-w-xl mx-auto">
            Upload your sticker design and see exactly how it looks
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Controls Panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-80 space-y-6"
          >
            {/* Upload Section */}
            <div className="card-dark rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider flex items-center gap-2">
                <Upload className="w-4 h-4 text-blue-400" />
                Upload Sticker
              </h3>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-4 px-6 border-2 border-dashed border-zinc-700 hover:border-blue-500/50 rounded-xl text-zinc-400 hover:text-blue-400 transition-all duration-300 flex items-center justify-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-lg bg-zinc-800 group-hover:bg-blue-500/20 flex items-center justify-center transition-colors">
                  <Plus className="w-5 h-5" />
                </div>
                <span className="font-medium">Choose Image</span>
              </button>
              
              {/* Sticker thumbnails */}
              {stickers.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {stickers.map((sticker) => (
                    <button
                      key={sticker.id}
                      onClick={() => handleStickerClick(sticker.id)}
                      className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                        activeSticker === sticker.id 
                          ? 'border-blue-500 shadow-lg shadow-blue-500/30' 
                          : 'border-zinc-700 hover:border-zinc-600'
                      }`}
                    >
                      <img src={sticker.src} alt="Sticker" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Laptop Size Selector */}
            <div className="card-dark rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider flex items-center gap-2">
                <Image className="w-4 h-4 text-violet-400" />
                Laptop Size
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {laptopSizes.map((size, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedSize(index)}
                    className={`py-3 px-4 rounded-xl font-medium text-sm transition-all duration-300 ${
                      selectedSize === index
                        ? 'bg-gradient-cta text-white shadow-lg shadow-blue-500/25'
                        : 'bg-zinc-800/50 text-zinc-400 hover:bg-zinc-800 hover:text-white border border-zinc-700/50'
                    }`}
                  >
                    {size.label}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Sticker Controls */}
            {activeSticker && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card-dark rounded-2xl p-6 space-y-5"
              >
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                  Adjust Sticker
                </h3>

                {/* Size Control */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-zinc-400">Size</span>
                    <Maximize2 className="w-4 h-4 text-zinc-500" />
                  </div>
                  <input
                    type="range"
                    min="0.3"
                    max="2"
                    step="0.05"
                    value={stickerScale}
                    onChange={handleScaleChange}
                    className="w-full h-2 bg-zinc-800 rounded-full appearance-none cursor-pointer accent-blue-500"
                  />
                  <div className="flex justify-between text-xs text-zinc-500 mt-2">
                    <span>Small</span>
                    <span>{Math.round(stickerScale * 100)}%</span>
                    <span>Large</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleRotate}
                    className="flex-1 py-3 px-4 bg-zinc-800 hover:bg-zinc-700 rounded-xl font-medium text-zinc-300 flex items-center justify-center gap-2 transition-colors"
                  >
                    <RotateCw className="w-4 h-4" />
                    Rotate
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleDeleteSticker}
                    className="py-3 px-4 bg-red-500/10 hover:bg-red-500/20 rounded-xl text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Preview Area */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex-1"
          >
            <div className="card-dark rounded-2xl p-8 lg:p-12 min-h-[500px] lg:min-h-[600px] flex items-center justify-center relative overflow-hidden">
              {/* Subtle grid pattern */}
              <div 
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)`,
                  backgroundSize: '24px 24px'
                }}
              />

              <div className="relative">
                {/* Laptop Mockup */}
                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 200, damping: 25 }}
                  style={{ width: laptop.width, height: laptop.height }}
                  ref={constraintsRef}
                  className="relative bg-gradient-to-br from-zinc-600 via-zinc-700 to-zinc-800 rounded-2xl shadow-2xl overflow-hidden border border-zinc-500/30"
                >
                  {/* Laptop Screen Area */}
                  <div className="absolute inset-2 md:inset-3 bg-zinc-900 rounded-xl">
                    <div className="absolute inset-1 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black rounded-lg">
                      {/* Center logo */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div 
                          animate={{ opacity: [0.2, 0.4, 0.2] }}
                          transition={{ duration: 4, repeat: Infinity }}
                          className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-zinc-700/30 flex items-center justify-center"
                        >
                          <div className="w-4 h-4 md:w-6 md:h-6 rounded-full bg-zinc-600/50" />
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  {/* Draggable Stickers */}
                  {stickers.map((sticker) => (
                    <DraggableSticker
                      key={sticker.id}
                      sticker={sticker}
                      isActive={activeSticker === sticker.id}
                      constraintsRef={constraintsRef}
                      onClick={() => handleStickerClick(sticker.id)}
                    />
                  ))}

                  {/* Empty state */}
                  {stickers.length === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-zinc-800/50 flex items-center justify-center">
                          <Upload className="w-8 h-8 text-zinc-600" />
                        </div>
                        <p className="text-zinc-500 text-sm">Upload a sticker to preview</p>
                      </div>
                    </div>
                  )}
                </motion.div>

                {/* Laptop Base */}
                <motion.div
                  layout
                  style={{ width: laptop.width }}
                  transition={{ type: "spring", stiffness: 200, damping: 25 }}
                >
                  <div className="h-2 md:h-3 bg-gradient-to-b from-zinc-500 to-zinc-600 rounded-b-lg mx-6 md:mx-10" />
                  <div className="h-1.5 md:h-2 bg-zinc-600 rounded-b-xl mx-3 md:mx-5 shadow-lg" />
                </motion.div>

                {/* Size label */}
                <motion.div 
                  layout
                  className="absolute -bottom-12 left-1/2 -translate-x-1/2"
                >
                  <span className="text-sm font-medium text-zinc-500">
                    {laptop.label} Display
                  </span>
                </motion.div>
              </div>
            </div>

            {/* Helper text */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="text-center text-zinc-500 mt-6 text-sm flex items-center justify-center gap-2"
            >
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              Drag stickers to position them on the laptop lid
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Separate Draggable Sticker Component
const DraggableSticker = ({ sticker, isActive, constraintsRef, onClick }) => {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springConfig = { stiffness: 400, damping: 30 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  return (
    <motion.div
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.1}
      dragTransition={{ bounceStiffness: 400, bounceDamping: 25 }}
      style={{ x: springX, y: springY }}
      animate={{ 
        scale: sticker.scale,
        rotate: sticker.rotation
      }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      whileHover={{ scale: sticker.scale * 1.05 }}
      whileTap={{ scale: sticker.scale * 0.95 }}
      onClick={onClick}
      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-xl shadow-2xl cursor-grab active:cursor-grabbing z-10 overflow-hidden ${
        isActive ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-zinc-900' : ''
      }`}
    >
      <img 
        src={sticker.src} 
        alt="Sticker" 
        className="w-full h-full object-cover pointer-events-none select-none"
        draggable={false}
      />
      
      {/* Selection indicator */}
      {isActive && (
        <>
          <div className="absolute -top-1 -left-1 w-3 h-3 bg-blue-500 rounded-full shadow-lg" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full shadow-lg" />
          <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-blue-500 rounded-full shadow-lg" />
          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-blue-500 rounded-full shadow-lg" />
        </>
      )}
    </motion.div>
  )
}

export default InteractivePreview
