import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuthStore, useSavedPreviewsStore, useStickerStore } from '../stores'
import { buttonMotion, springs, staggerContainer, staggerItem } from '../lib/motion'
import { 
  Plus, Laptop, LogOut, Settings, Clock, Image, 
  ChevronRight, Sparkles, Layers, FolderOpen 
} from 'lucide-react'

const DashboardPage = () => {
  const navigate = useNavigate()
  const { user, isAdmin, logout } = useAuthStore()
  const { previews } = useSavedPreviewsStore()
  const { stickers } = useStickerStore()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const recentPreviews = previews.slice(-4).reverse()

  const containerVariants = staggerContainer(0.08)

  const itemVariants = staggerItem

  return (
    <div className="min-h-screen bg-[#09090b]">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="border-b border-zinc-800/50"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="w-10 h-10 rounded-xl bg-gradient-cta flex items-center justify-center"
            >
              <Laptop className="w-5 h-5 text-white" />
            </motion.div>
            <span className="text-xl font-bold text-white">Stix</span>
            <AnimatePresence>
              {isAdmin && (
                <motion.span 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="px-2 py-1 rounded-md bg-violet-500/20 text-violet-400 text-xs font-medium"
                >
                  Admin
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-4">
            <motion.button 
              {...buttonMotion}
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              <Settings className="w-5 h-5" />
            </motion.button>
            <div className="h-8 w-px bg-zinc-800" />
            <div className="flex items-center gap-3">
              <motion.div 
                whileHover={{ scale: 1.1 }}
                className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white text-sm font-medium"
              >
                {user?.name?.charAt(0).toUpperCase()}
              </motion.div>
              <span className="text-sm text-zinc-300 hidden sm:block">{user?.name}</span>
            </div>
            <motion.button 
              {...buttonMotion}
              onClick={handleLogout}
              className="p-2 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Welcome Section */}
          <motion.div variants={itemVariants} className="mb-12">
            <h1 className="text-3xl font-bold text-white mb-2">
              Welcome back, {user?.name?.split(' ')[0]}
            </h1>
            <p className="text-zinc-400">
              Create and manage your sticker previews
            </p>
          </motion.div>

          {/* Quick Actions */}
          <motion.div variants={itemVariants} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {/* Create New Preview */}
            <motion.button
              onClick={() => navigate('/app/preview')}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="group p-6 rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-blue-500/20 hover:border-blue-500/40 transition-all text-left"
            >
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 90 }}
                transition={springs.quick}
                className="w-12 h-12 rounded-xl bg-gradient-cta flex items-center justify-center mb-4"
              >
                <Plus className="w-6 h-6 text-white" />
              </motion.div>
              <h3 className="text-lg font-semibold text-white mb-1">Create New Preview</h3>
              <p className="text-sm text-zinc-400">Start a new sticker preview session</p>
            </motion.button>

            {/* Sticker Library */}
            <motion.button
              onClick={() => navigate('/app/preview')}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="group p-6 rounded-2xl card-dark hover:border-zinc-700 transition-all text-left"
            >
              <motion.div 
                whileHover={{ scale: 1.1 }}
                transition={springs.quick}
                className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center mb-4 group-hover:bg-zinc-700 transition-colors"
              >
                <Image className="w-6 h-6 text-zinc-400" />
              </motion.div>
              <h3 className="text-lg font-semibold text-white mb-1">Sticker Library</h3>
              <p className="text-sm text-zinc-400">{stickers.length} stickers available</p>
            </motion.button>

            {/* Saved Previews */}
            <motion.button
              onClick={() => navigate('/app/preview')}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="group p-6 rounded-2xl card-dark hover:border-zinc-700 transition-all text-left"
            >
              <motion.div 
                whileHover={{ scale: 1.1 }}
                transition={springs.quick}
                className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center mb-4 group-hover:bg-zinc-700 transition-colors"
              >
                <FolderOpen className="w-6 h-6 text-zinc-400" />
              </motion.div>
              <h3 className="text-lg font-semibold text-white mb-1">Saved Previews</h3>
              <p className="text-sm text-zinc-400">{previews.length} saved configurations</p>
            </motion.button>
          </motion.div>

          {/* Recent Previews */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-zinc-400" />
                Recent Previews
              </h2>
              {previews.length > 0 && (
                <button 
                  onClick={() => navigate('/app/preview')}
                  className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1"
                >
                  View all <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {recentPreviews.length > 0 ? (
              <motion.div 
                variants={staggerContainer(0.05)}
                initial="hidden"
                animate="visible"
                className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
              >
                {recentPreviews.map((preview) => (
                  <motion.button
                    key={preview.id}
                    variants={staggerItem}
                    whileHover={{ y: -6, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigate(`/app/preview/${preview.id}`)}
                    className="p-4 rounded-xl card-dark text-left group"
                  >
                    <div className="aspect-video rounded-lg bg-zinc-800 mb-3 flex items-center justify-center overflow-hidden">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={springs.quick}
                      >
                        <Laptop className="w-12 h-12 text-zinc-600" />
                      </motion.div>
                    </div>
                    <h3 className="font-medium text-white truncate group-hover:text-blue-400 transition-colors">
                      {preview.name}
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1">
                      {preview.laptopSize} • {preview.stickers.length} stickers
                    </p>
                  </motion.button>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center py-16 rounded-2xl card-dark"
              >
                <Layers className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-zinc-400 mb-2">No previews yet</h3>
                <p className="text-sm text-zinc-500 mb-6">
                  Create your first sticker preview to get started
                </p>
                <motion.button
                  {...buttonMotion}
                  onClick={() => navigate('/app/preview')}
                  className="px-6 py-3 rounded-xl btn-primary inline-flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Create Preview
                </motion.button>
              </motion.div>
            )}
          </motion.div>

          {/* Tips Section */}
          <motion.div 
            variants={itemVariants} 
            className="mt-12"
            whileHover={{ scale: 1.01 }}
            transition={springs.soft}
          >
            <div className="p-6 rounded-2xl bg-gradient-to-r from-violet-500/10 to-blue-500/10 border border-violet-500/20">
              <div className="flex items-start gap-4">
                <motion.div 
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center flex-shrink-0"
                >
                  <Sparkles className="w-5 h-5 text-violet-400" />
                </motion.div>
                <div>
                  <h3 className="font-semibold text-white mb-1">Quick Tip</h3>
                  <p className="text-sm text-zinc-400">
                    Upload your sticker images in PNG format with transparent backgrounds for the best results. 
                    You can drag and position them directly on the 3D laptop model.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}

export default DashboardPage
