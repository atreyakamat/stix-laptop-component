import { useRef, useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePreviewStore } from '../stores'
import { GripVertical } from 'lucide-react'

/**
 * BeforeAfterSlider - Comparison slider overlay for the canvas
 * Shows clean laptop on left, stickered on right
 */
const BeforeAfterSlider = () => {
  const sliderRef = useRef(null)
  const containerRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  
  const { 
    showBeforeAfter, 
    beforeAfterPosition, 
    setBeforeAfterPosition,
    placedStickers 
  } = usePreviewStore()
  
  const handleMouseDown = useCallback((e) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])
  
  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
  }, [])
  
  const handleMouseMove = useCallback((e) => {
    if (!isDragging || !containerRef.current) return
    
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100))
    
    setBeforeAfterPosition(percentage)
  }, [isDragging, setBeforeAfterPosition])
  
  const handleTouchMove = useCallback((e) => {
    if (!isDragging || !containerRef.current) return
    
    const touch = e.touches[0]
    const rect = containerRef.current.getBoundingClientRect()
    const x = touch.clientX - rect.left
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100))
    
    setBeforeAfterPosition(percentage)
  }, [isDragging, setBeforeAfterPosition])
  
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      document.addEventListener('touchmove', handleTouchMove)
      document.addEventListener('touchend', handleMouseUp)
    }
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('touchmove', handleTouchMove)
      document.removeEventListener('touchend', handleMouseUp)
    }
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove])
  
  if (!showBeforeAfter || placedStickers.length === 0) return null
  
  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 pointer-events-none z-10"
    >
      {/* Before label */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-zinc-900/80 backdrop-blur-sm border border-zinc-700/50 text-xs font-medium text-zinc-300"
      >
        Before
      </motion.div>
      
      {/* After label */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-blue-500/20 backdrop-blur-sm border border-blue-500/30 text-xs font-medium text-blue-300"
      >
        After
      </motion.div>
      
      {/* Mask overlay - hides stickers on left side */}
      <div 
        className="absolute inset-0 bg-[#09090b]"
        style={{
          clipPath: `inset(0 ${100 - beforeAfterPosition}% 0 0)`,
        }}
      />
      
      {/* Divider line */}
      <motion.div
        ref={sliderRef}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="absolute top-0 bottom-0 pointer-events-auto cursor-ew-resize"
        style={{ left: `${beforeAfterPosition}%`, transform: 'translateX(-50%)' }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
      >
        {/* Line */}
        <div className="absolute top-0 bottom-0 left-1/2 w-0.5 -translate-x-1/2 bg-white/80 shadow-lg" />
        
        {/* Handle */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center transition-transform ${
            isDragging ? 'scale-110' : ''
          }`}
        >
          <GripVertical className="w-5 h-5 text-zinc-600" />
        </motion.div>
        
        {/* Arrows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-8 pointer-events-none">
          <motion.div
            animate={{ x: [-2, 2, -2] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-6 -ml-14"
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-white/60">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
          <motion.div
            animate={{ x: [2, -2, 2] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-6 ml-14"
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-white/60">
              <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default BeforeAfterSlider
