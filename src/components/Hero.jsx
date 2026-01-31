import { motion } from 'framer-motion'
import { Laptop, Sparkles } from 'lucide-react'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden bg-gradient-subtle">
      {/* Ambient background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px]" 
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-500/5 rounded-full blur-[150px]" />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto text-center z-10"
      >
        {/* Badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-5 py-2.5 glass rounded-full mb-8"
        >
          <Sparkles className="w-4 h-4 text-violet-400" />
          <span className="text-sm font-medium text-zinc-300">
            Precision preview for all laptop sizes
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight"
        >
          Visualize Your Sticker
          <br />
          <span className="gradient-text">Before You Commit</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-zinc-400 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Upload, position, and preview your designs on accurate laptop models.
          <br className="hidden md:block" />
          Perfect placement. Zero guesswork.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#preview"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-cta text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] transition-all duration-300"
          >
            <span>Start Previewing</span>
            <motion.svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </motion.svg>
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-2 px-8 py-4 glass text-zinc-200 font-semibold rounded-xl hover:bg-white/10 transition-all duration-300"
          >
            See How It Works
          </a>
        </motion.div>

        {/* Laptop Mockup */}
        <motion.div
          variants={itemVariants}
          className="mt-20 relative"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative mx-auto"
          >
            {/* Glow behind laptop */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-gradient-to-r from-blue-500/20 via-violet-500/20 to-purple-500/20 rounded-full blur-[60px]" />
            
            {/* Laptop Lid */}
            <div className="relative w-[340px] md:w-[500px] lg:w-[600px] mx-auto">
              <div className="aspect-[16/10] bg-gradient-to-br from-zinc-700 to-zinc-800 rounded-2xl shadow-2xl relative overflow-hidden border border-zinc-600/50">
                {/* Screen bezel */}
                <div className="absolute inset-2 md:inset-3 bg-zinc-900 rounded-xl overflow-hidden">
                  {/* Screen content */}
                  <div className="absolute inset-1 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black rounded-lg flex items-center justify-center">
                    {/* Center logo area */}
                    <motion.div
                      animate={{ opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="w-12 h-12 rounded-full bg-zinc-700/50 flex items-center justify-center"
                    >
                      <Laptop className="w-6 h-6 text-zinc-500" />
                    </motion.div>
                  </div>
                </div>
                
                {/* Sample sticker on laptop */}
                <motion.div
                  animate={{ 
                    rotate: [0, 2, 0, -2, 0],
                    scale: [1, 1.02, 1]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-[30%] right-[15%] z-10"
                >
                  <div className="w-16 h-16 md:w-24 md:h-24 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 shadow-lg shadow-violet-500/30 flex items-center justify-center overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center">
                      <Sparkles className="w-8 h-8 md:w-12 md:h-12 text-white/80" />
                    </div>
                  </div>
                </motion.div>
              </div>
              
              {/* Laptop Hinge */}
              <div className="h-2 md:h-3 bg-gradient-to-b from-zinc-600 to-zinc-700 rounded-b-lg mx-8 md:mx-12" />
              
              {/* Laptop Base */}
              <div className="h-1.5 md:h-2 bg-zinc-700 rounded-b-xl mx-4 md:mx-6 shadow-lg" />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-zinc-600 rounded-full flex justify-center pt-2"
        >
          <motion.div 
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-2.5 bg-zinc-500 rounded-full" 
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
