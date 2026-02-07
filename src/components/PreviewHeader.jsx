import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  useAuthStore, usePreviewStore, useSavedPreviewsStore, useUIStore 
} from '../stores'
import { buttonMotion, modalOverlay, modalContent, springs } from '../lib/motion'
import { downloadImage, generateFilename, EXPORT_PRESETS } from '../lib/exportUtils'
import { 
  ChevronLeft, PanelLeft, PanelRight, Save, RotateCcw, 
  Download, LogOut, Laptop, Check, Image
} from 'lucide-react'

const PreviewHeader = ({ canvasRef }) => {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const { selectedLaptopSize, placedStickers, clearPlacedStickers } = usePreviewStore()
  const { savePreview } = useSavedPreviewsStore()
  const { leftPanelOpen, rightPanelOpen, toggleLeftPanel, toggleRightPanel } = useUIStore()
  
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [showExportModal, setShowExportModal] = useState(false)
  const [saveName, setSaveName] = useState('')
  const [saved, setSaved] = useState(false)
  const [exporting, setExporting] = useState(false)

  const handleSave = () => {
    if (placedStickers.length === 0) return
    setShowSaveModal(true)
  }

  const handleExport = () => {
    if (placedStickers.length === 0) return
    setShowExportModal(true)
  }

  const exportPreview = useCallback(async (preset) => {
    setExporting(true)
    
    try {
      // Get the canvas element from the Three.js renderer
      const canvas = document.querySelector('canvas')
      if (!canvas) {
        throw new Error('Canvas not found')
      }
      
      // Create a temporary canvas for high-res export
      const tempCanvas = document.createElement('canvas')
      tempCanvas.width = preset.width
      tempCanvas.height = preset.height
      const ctx = tempCanvas.getContext('2d')
      
      // Fill with background color
      ctx.fillStyle = '#09090b'
      ctx.fillRect(0, 0, preset.width, preset.height)
      
      // Calculate scaling to fit canvas
      const scale = Math.min(preset.width / canvas.width, preset.height / canvas.height)
      const x = (preset.width - canvas.width * scale) / 2
      const y = (preset.height - canvas.height * scale) / 2
      
      // Draw the WebGL canvas
      ctx.drawImage(canvas, x, y, canvas.width * scale, canvas.height * scale)
      
      // Add subtle vignette
      const gradient = ctx.createRadialGradient(
        preset.width / 2, preset.height / 2, 0,
        preset.width / 2, preset.height / 2, Math.max(preset.width, preset.height) / 1.5
      )
      gradient.addColorStop(0, 'rgba(0,0,0,0)')
      gradient.addColorStop(1, 'rgba(0,0,0,0.3)')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, preset.width, preset.height)
      
      // Download
      const dataUrl = tempCanvas.toDataURL('image/png', 1.0)
      downloadImage(dataUrl, generateFilename(`stix-${preset.name.toLowerCase().replace(/\s+/g, '-')}`))
      
      setShowExportModal(false)
    } catch (error) {
      console.error('Export failed:', error)
      alert('Export failed. Please try again.')
    } finally {
      setExporting(false)
    }
  }, [])

  const confirmSave = () => {
    savePreview(saveName || `Preview ${new Date().toLocaleDateString()}`)
    setSaved(true)
    setTimeout(() => {
      setShowSaveModal(false)
      setSaved(false)
      setSaveName('')
    }, 1500)
  }

  const handleReset = () => {
    if (confirm('Clear all stickers from the preview?')) {
      clearPlacedStickers()
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      <motion.header 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="h-14 border-b border-zinc-800/50 flex items-center justify-between px-4 bg-[#0c0c0e]/90 backdrop-blur-sm z-50"
      >
        {/* Left Section */}
        <div className="flex items-center gap-3">
          <motion.button
            {...buttonMotion}
            onClick={() => navigate('/app')}
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>
          
          <div className="h-6 w-px bg-zinc-800" />
          
          <div className="flex items-center gap-2">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="w-8 h-8 rounded-lg bg-gradient-cta flex items-center justify-center"
            >
              <Laptop className="w-4 h-4 text-white" />
            </motion.div>
            <div>
              <span className="text-sm font-medium text-white">Preview</span>
              <motion.span 
                key={selectedLaptopSize}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-zinc-500 ml-2"
              >
                {selectedLaptopSize}
              </motion.span>
            </div>
          </div>
        </div>

        {/* Center Section - Panel Toggles */}
        <div className="flex items-center gap-2">
          <motion.button
            {...buttonMotion}
            onClick={toggleLeftPanel}
            className={`p-2 rounded-lg transition-colors ${
              leftPanelOpen 
                ? 'text-blue-400 bg-blue-500/10' 
                : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
            }`}
            title="Toggle Sticker Library"
          >
            <PanelLeft className="w-5 h-5" />
          </motion.button>
          <motion.button
            {...buttonMotion}
            onClick={toggleRightPanel}
            className={`p-2 rounded-lg transition-colors ${
              rightPanelOpen 
                ? 'text-blue-400 bg-blue-500/10' 
                : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
            }`}
            title="Toggle Controls"
          >
            <PanelRight className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          <motion.button
            {...buttonMotion}
            onClick={handleReset}
            disabled={placedStickers.length === 0}
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:transform-none"
            title="Reset Preview"
          >
            <RotateCcw className="w-5 h-5" />
          </motion.button>
          
          <motion.button
            {...buttonMotion}
            onClick={handleSave}
            disabled={placedStickers.length === 0}
            className="px-4 py-2 rounded-lg bg-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-700 transition-colors flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed disabled:transform-none"
          >
            <Save className="w-4 h-4" />
            <span className="text-sm font-medium">Save</span>
          </motion.button>

          <motion.button
            {...buttonMotion}
            onClick={handleExport}
            disabled={placedStickers.length === 0}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-violet-500 text-white transition-colors flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed disabled:transform-none"
          >
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Export</span>
          </motion.button>

          <div className="h-6 w-px bg-zinc-800 mx-1" />

          <div className="flex items-center gap-2">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white text-xs font-medium"
            >
              {user?.name?.charAt(0).toUpperCase()}
            </motion.div>
            <motion.button
              {...buttonMotion}
              onClick={handleLogout}
              className="p-2 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Save Modal */}
      <AnimatePresence>
        {showSaveModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <motion.div 
              variants={modalOverlay}
              initial="initial"
              animate="animate"
              exit="exit"
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => !saved && setShowSaveModal(false)}
            />
            <motion.div
              variants={modalContent}
              initial="initial"
              animate="animate"
              exit="exit"
              className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-6 w-full max-w-md mx-4"
            >
              <AnimatePresence mode="wait">
                {saved ? (
                  <motion.div 
                    key="saved"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-4"
                  >
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={springs.quick}
                      className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4"
                    >
                      <Check className="w-8 h-8 text-emerald-400" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-white">Saved!</h3>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <h3 className="text-xl font-semibold text-white mb-2">Save Preview</h3>
                    <p className="text-zinc-400 text-sm mb-6">
                      Give your preview a name to find it later
                    </p>
                    
                    <input
                      type="text"
                      value={saveName}
                      onChange={(e) => setSaveName(e.target.value)}
                      placeholder="My Laptop Preview"
                      className="w-full px-4 py-3 rounded-xl input-dark text-white placeholder:text-zinc-500 mb-6"
                      autoFocus
                    />
                    
                    <div className="flex gap-3">
                      <motion.button
                        {...buttonMotion}
                        onClick={() => setShowSaveModal(false)}
                        className="flex-1 py-3 rounded-xl btn-secondary"
                      >
                        Cancel
                      </motion.button>
                      <motion.button
                        {...buttonMotion}
                        onClick={confirmSave}
                        className="flex-1 py-3 rounded-xl btn-primary"
                      >
                        Save Preview
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Export Modal */}
      <AnimatePresence>
        {showExportModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <motion.div 
              variants={modalOverlay}
              initial="initial"
              animate="animate"
              exit="exit"
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => !exporting && setShowExportModal(false)}
            />
            <motion.div
              variants={modalContent}
              initial="initial"
              animate="animate"
              exit="exit"
              className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-6 w-full max-w-md mx-4"
            >
              <h3 className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
                <Image className="w-5 h-5 text-blue-400" />
                Export Preview
              </h3>
              <p className="text-zinc-400 text-sm mb-6">
                Choose a resolution for your preview image
              </p>
              
              <div className="grid grid-cols-2 gap-3 mb-6">
                {Object.entries(EXPORT_PRESETS).map(([key, preset]) => (
                  <motion.button
                    key={key}
                    {...buttonMotion}
                    onClick={() => exportPreview(preset)}
                    disabled={exporting}
                    className="p-4 rounded-xl bg-zinc-800/50 border border-zinc-700/50 hover:border-blue-500/50 hover:bg-zinc-800 transition-all text-left disabled:opacity-50"
                  >
                    <div className="font-medium text-white mb-1">{preset.name}</div>
                    <div className="text-xs text-zinc-500">{preset.width} × {preset.height}</div>
                  </motion.button>
                ))}
              </div>
              
              {exporting && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center justify-center gap-2 text-blue-400 mb-4"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full"
                  />
                  <span className="text-sm">Generating preview...</span>
                </motion.div>
              )}
              
              <motion.button
                {...buttonMotion}
                onClick={() => setShowExportModal(false)}
                disabled={exporting}
                className="w-full py-3 rounded-xl btn-secondary"
              >
                Cancel
              </motion.button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}

export default PreviewHeader
