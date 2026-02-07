import { useRef, useCallback, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  useAuthStore, useStickerStore, usePreviewStore, useSavedPreviewsStore 
} from '../../stores'
import { buttonMotion, staggerContainer, staggerItem, springs, fadeInUp } from '../../lib/motion'
import { 
  Upload, Plus, Image, Laptop, FolderOpen, Trash2, 
  Search, X, Clock, ChevronRight 
} from 'lucide-react'

const LeftPanel = () => {
  const [activeTab, setActiveTab] = useState('stickers')
  const [searchQuery, setSearchQuery] = useState('')
  const fileInputRef = useRef(null)
  
  const { isAdmin } = useAuthStore()
  const { stickers, addSticker, removeSticker } = useStickerStore()
  const { addPlacedSticker, selectedLaptopSize, setLaptopSize, laptopSizes } = usePreviewStore()
  const { previews, loadPreview, deletePreview } = useSavedPreviewsStore()

  const handleFileUpload = useCallback((e) => {
    const files = Array.from(e.target.files)
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader()
        reader.onload = (event) => {
          addSticker({
            name: file.name.replace(/\.[^/.]+$/, ''),
            src: event.target.result,
            category: 'Custom'
          })
        }
        reader.readAsDataURL(file)
      }
    })
    e.target.value = ''
  }, [addSticker])

  const handleStickerClick = (sticker) => {
    addPlacedSticker(sticker)
  }

  const filteredStickers = stickers.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const tabs = [
    { id: 'stickers', label: 'Stickers', icon: Image },
    { id: 'laptops', label: 'Laptops', icon: Laptop },
    { id: 'saved', label: 'Saved', icon: FolderOpen }
  ]

  // Tab content animation
  const tabContentVariants = {
    initial: { opacity: 0, x: -10 },
    animate: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
    },
    exit: { 
      opacity: 0, 
      x: 10,
      transition: { duration: 0.15 }
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="h-full panel flex flex-col"
    >
      {/* Tabs */}
      <div className="flex border-b border-zinc-800/50">
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            whileHover={{ backgroundColor: 'rgba(63, 63, 70, 0.3)' }}
            whileTap={{ scale: 0.98 }}
            className={`flex-1 py-3 px-4 text-sm font-medium transition-colors flex items-center justify-center gap-2 relative ${
              activeTab === tab.id
                ? 'text-white'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span className="hidden sm:inline">{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
                transition={springs.quick}
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden flex flex-col">
        <AnimatePresence mode="wait">
        {/* Stickers Tab */}
        {activeTab === 'stickers' && (
          <motion.div
            key="stickers-tab"
            variants={tabContentVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="flex-1 flex flex-col"
          >
            {/* Search & Upload */}
            <div className="p-4 space-y-3 border-b border-zinc-800/50">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search stickers..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg input-dark text-sm text-white placeholder:text-zinc-500"
                />
                <AnimatePresence>
                  {searchQuery && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              {/* Upload Button (Admin only or always for demo) */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileUpload}
                className="hidden"
              />
              <motion.button
                {...buttonMotion}
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-2.5 px-4 rounded-lg border border-dashed border-zinc-700 hover:border-blue-500/50 text-zinc-400 hover:text-blue-400 transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <Upload className="w-4 h-4" />
                Upload Sticker
              </motion.button>
            </div>

            {/* Sticker Grid */}
            <div className="flex-1 overflow-y-auto p-4">
              {filteredStickers.length > 0 ? (
                <motion.div 
                  variants={staggerContainer(0.03)}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-3 gap-2"
                >
                  {filteredStickers.map((sticker) => (
                    <motion.button
                      key={sticker.id}
                      variants={staggerItem}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleStickerClick(sticker)}
                      className="group relative aspect-square rounded-lg bg-zinc-800/50 border border-zinc-700/50 hover:border-blue-500/50 overflow-hidden transition-colors"
                    >
                      <img
                        src={sticker.src}
                        alt={sticker.name}
                        className="w-full h-full object-contain p-2"
                      />
                      {isAdmin && (
                        <motion.button
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileHover={{ scale: 1.1 }}
                          onClick={(e) => {
                            e.stopPropagation()
                            removeSticker(sticker.id)
                          }}
                          className="absolute top-1 right-1 p-1 rounded bg-red-500/80 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-3 h-3" />
                        </motion.button>
                      )}
                    </motion.button>
                  ))}
                </motion.div>
              ) : (
                <motion.div 
                  {...fadeInUp}
                  className="text-center py-12"
                >
                  <Image className="w-12 h-12 text-zinc-700 mx-auto mb-3" />
                  <p className="text-zinc-500 text-sm">
                    {searchQuery ? 'No stickers found' : 'No stickers yet'}
                  </p>
                  <p className="text-zinc-600 text-xs mt-1">
                    Upload your first sticker
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {/* Laptops Tab */}
        {activeTab === 'laptops' && (
          <motion.div 
            key="laptops-tab"
            variants={tabContentVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="p-4 space-y-2"
          >
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-4">Select Size</p>
            {Object.keys(laptopSizes).map((size, index) => (
              <motion.button
                key={size}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setLaptopSize(size)}
                className={`w-full p-4 rounded-xl text-left transition-all ${
                  selectedLaptopSize === size
                    ? 'bg-blue-500/20 border border-blue-500/50 text-white'
                    : 'bg-zinc-800/50 border border-zinc-700/50 text-zinc-300 hover:bg-zinc-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{size}</div>
                    <div className="text-xs text-zinc-500 mt-1">
                      {size === '13"' && 'MacBook Air / Pro 13'}
                      {size === '14"' && 'MacBook Pro 14 / ThinkPad'}
                      {size === '15.6"' && 'Standard Windows Laptop'}
                      {size === '16"' && 'MacBook Pro 16 / Gaming'}
                    </div>
                  </div>
                  <AnimatePresence>
                    {selectedLaptopSize === size && (
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        transition={springs.quick}
                        className="w-2 h-2 rounded-full bg-blue-500" 
                      />
                    )}
                  </AnimatePresence>
                </div>
              </motion.button>
            ))}
          </motion.div>
        )}

        {/* Saved Tab */}
        {activeTab === 'saved' && (
          <motion.div 
            key="saved-tab"
            variants={tabContentVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="flex-1 overflow-y-auto p-4"
          >
            {previews.length > 0 ? (
              <motion.div 
                variants={staggerContainer(0.05)}
                initial="hidden"
                animate="visible"
                className="space-y-2"
              >
                {previews.map((preview) => (
                  <motion.div
                    key={preview.id}
                    variants={staggerItem}
                    whileHover={{ scale: 1.02, x: 4 }}
                    className="group p-3 rounded-xl bg-zinc-800/50 border border-zinc-700/50 hover:border-zinc-600 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => loadPreview(preview.id)}
                        className="flex-1 text-left"
                      >
                        <div className="font-medium text-white text-sm">{preview.name}</div>
                        <div className="text-xs text-zinc-500 mt-1 flex items-center gap-2">
                          <span>{preview.laptopSize}</span>
                          <span>•</span>
                          <span>{preview.stickers.length} stickers</span>
                        </div>
                      </button>
                      <div className="flex items-center gap-1">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => loadPreview(preview.id)}
                          className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => deletePreview(preview.id)}
                          className="p-2 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-red-500/10 transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                {...fadeInUp}
                className="text-center py-12"
              >
                <FolderOpen className="w-12 h-12 text-zinc-700 mx-auto mb-3" />
                <p className="text-zinc-500 text-sm">No saved previews</p>
                <p className="text-zinc-600 text-xs mt-1">
                  Save your first preview to see it here
                </p>
              </motion.div>
            )}
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default LeftPanel
