import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion'
import { 
  Sparkles, Layers, Palette, Zap, ArrowRight, 
  Play, Star, ChevronDown, MousePointer2, 
  Laptop, Sticker, Eye, Download, Grid3X3, Sun
} from 'lucide-react'

// Skeuomorphic Card Component
const SkeuCard = ({ children, className = '', glow = false, hover = true }) => (
  <motion.div
    whileHover={hover ? { y: -4, scale: 1.01 } : {}}
    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    className={`relative ${className}`}
  >
    {/* Outer shadow for depth */}
    <div className="absolute -inset-0.5 bg-gradient-to-b from-zinc-700/50 to-zinc-900 rounded-[22px]" />
    
    {/* Inner container */}
    <div className="relative bg-gradient-to-b from-zinc-800 to-zinc-900 rounded-[20px] overflow-hidden">
      {/* Top highlight */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      
      {/* Inner shadow */}
      <div className="absolute inset-0 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),inset_0_-1px_1px_rgba(0,0,0,0.3)]" />
      
      {/* Glow effect */}
      {glow && (
        <div className="absolute -inset-px bg-gradient-to-b from-blue-500/20 via-transparent to-purple-500/20 rounded-[20px] opacity-50" />
      )}
      
      {children}
    </div>
  </motion.div>
)

// Skeuomorphic Button
const SkeuButton = ({ children, primary = false, className = '', ...props }) => (
  <motion.button
    whileHover={{ scale: 1.02, y: -2 }}
    whileTap={{ scale: 0.98, y: 0 }}
    className={`relative group ${className}`}
    {...props}
  >
    {/* Button shadow */}
    <div className={`absolute -inset-0.5 rounded-xl ${
      primary 
        ? 'bg-gradient-to-b from-blue-400 to-blue-700' 
        : 'bg-gradient-to-b from-zinc-600 to-zinc-800'
    }`} />
    
    {/* Button body */}
    <div className={`relative px-6 py-3 rounded-[10px] font-medium flex items-center justify-center gap-2 transition-all ${
      primary
        ? 'bg-gradient-to-b from-blue-500 to-blue-600 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),inset_0_-1px_1px_rgba(0,0,0,0.2)]'
        : 'bg-gradient-to-b from-zinc-700 to-zinc-800 text-zinc-100 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),inset_0_-1px_1px_rgba(0,0,0,0.2)]'
    }`}>
      {/* Top highlight */}
      <div className="absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      
      {children}
    </div>
  </motion.button>
)

// Animated Sticker that floats
const FloatingSticker = ({ delay = 0, x, y, rotation, scale = 1, emoji }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ 
      opacity: 1, 
      scale: scale,
      y: [0, -10, 0],
      rotate: [rotation - 3, rotation + 3, rotation - 3]
    }}
    transition={{
      opacity: { delay, duration: 0.5 },
      scale: { delay, duration: 0.5, type: 'spring' },
      y: { delay: delay + 0.5, duration: 4, repeat: Infinity, ease: 'easeInOut' },
      rotate: { delay: delay + 0.5, duration: 6, repeat: Infinity, ease: 'easeInOut' }
    }}
    className="absolute text-4xl select-none pointer-events-none"
    style={{ left: x, top: y }}
  >
    <div className="relative">
      {/* Sticker shadow */}
      <div className="absolute inset-0 blur-lg opacity-30 scale-110">
        {emoji}
      </div>
      {emoji}
    </div>
  </motion.div>
)

// Animated laptop mockup with stickers
const LaptopMockup = () => {
  const [hoveredSticker, setHoveredSticker] = useState(null)
  
  const stickers = [
    { id: 1, emoji: '🚀', x: '20%', y: '30%' },
    { id: 2, emoji: '⚡', x: '60%', y: '20%' },
    { id: 3, emoji: '🎨', x: '40%', y: '60%' },
    { id: 4, emoji: '✨', x: '75%', y: '50%' },
    { id: 5, emoji: '🎯', x: '15%', y: '65%' },
  ]
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.8, type: 'spring' }}
      className="relative w-full max-w-2xl mx-auto"
    >
      {/* Laptop glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-500/20 via-transparent to-purple-500/10 blur-3xl" />
      
      {/* Laptop body */}
      <div className="relative">
        {/* Screen */}
        <div className="relative mx-auto w-[90%]">
          {/* Screen bezel */}
          <div className="relative bg-gradient-to-b from-zinc-700 to-zinc-900 rounded-t-2xl p-1">
            {/* Screen inner */}
            <div className="relative bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-t-xl overflow-hidden aspect-[16/10]">
              {/* Screen reflection */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent" />
              
              {/* Lid surface */}
              <div className="absolute inset-4 rounded-lg bg-gradient-to-br from-zinc-700/50 to-zinc-800/50 border border-zinc-600/30">
                {/* Stickers on lid */}
                {stickers.map((sticker, i) => (
                  <motion.div
                    key={sticker.id}
                    initial={{ opacity: 0, scale: 0, rotate: -20 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ 
                      delay: 0.8 + i * 0.15,
                      type: 'spring',
                      stiffness: 200,
                      damping: 15
                    }}
                    whileHover={{ scale: 1.2, rotate: 5, zIndex: 10 }}
                    onHoverStart={() => setHoveredSticker(sticker.id)}
                    onHoverEnd={() => setHoveredSticker(null)}
                    className="absolute text-3xl cursor-pointer transition-shadow"
                    style={{ left: sticker.x, top: sticker.y }}
                  >
                    <div className={`relative transition-all duration-300 ${
                      hoveredSticker === sticker.id ? 'drop-shadow-[0_8px_16px_rgba(59,130,246,0.5)]' : 'drop-shadow-lg'
                    }`}>
                      {sticker.emoji}
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {/* Logo area (center) */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-zinc-600/50 flex items-center justify-center"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-zinc-500 to-zinc-700" />
              </motion.div>
            </div>
          </div>
          
          {/* Camera notch */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-zinc-600" />
        </div>
        
        {/* Keyboard base */}
        <div className="relative mx-auto w-full">
          <div className="h-4 bg-gradient-to-b from-zinc-600 to-zinc-700 rounded-b-xl shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
            {/* Keyboard indent */}
            <div className="absolute inset-x-[20%] top-0 h-1 bg-zinc-800 rounded-b" />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Feature card with skeuomorphic styling
const FeatureCard = ({ icon: Icon, title, description, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ delay, duration: 0.5, type: 'spring' }}
  >
    <SkeuCard className="h-full">
      <div className="p-6">
        {/* Icon container */}
        <div className="relative w-14 h-14 mb-4">
          {/* Icon glow */}
          <div className="absolute inset-0 bg-blue-500/20 rounded-xl blur-lg" />
          
          {/* Icon background */}
          <div className="relative w-full h-full rounded-xl bg-gradient-to-b from-zinc-700 to-zinc-800 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),inset_0_-1px_1px_rgba(0,0,0,0.2)]">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <Icon className="w-6 h-6 text-blue-400" />
          </div>
        </div>
        
        <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
        <p className="text-zinc-400 text-sm leading-relaxed">{description}</p>
      </div>
    </SkeuCard>
  </motion.div>
)

// Testimonial with avatar
const Testimonial = ({ name, role, content, avatar, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
  >
    <SkeuCard>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          {/* Avatar with ring */}
          <div className="relative">
            <div className="absolute -inset-0.5 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full" />
            <div className="relative w-12 h-12 rounded-full bg-zinc-800 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-zinc-600 to-zinc-700 flex items-center justify-center text-lg">
                {avatar}
              </div>
            </div>
          </div>
          <div>
            <div className="font-medium text-white">{name}</div>
            <div className="text-xs text-zinc-500">{role}</div>
          </div>
        </div>
        
        <div className="flex gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          ))}
        </div>
        
        <p className="text-zinc-300 text-sm leading-relaxed">"{content}"</p>
      </div>
    </SkeuCard>
  </motion.div>
)

// Scroll indicator
const ScrollIndicator = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 2 }}
    className="absolute bottom-8 left-1/2 -translate-x-1/2"
  >
    <motion.div
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      className="flex flex-col items-center gap-2 text-zinc-500"
    >
      <span className="text-xs uppercase tracking-wider">Scroll</span>
      <ChevronDown className="w-5 h-5" />
    </motion.div>
  </motion.div>
)

// Main Landing Page
const LandingPage = () => {
  const navigate = useNavigate()
  const { scrollYProgress } = useScroll()
  const headerOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 1])
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -100])
  
  const features = [
    {
      icon: Laptop,
      title: 'Smart Surface Awareness',
      description: 'Stickers align perfectly to the laptop lid. No floating, just realism.'
    },
    {
      icon: MousePointer2,
      title: 'Magnetic Zones',
      description: 'Invisible guides help you place stickers confidently. Center, corners, perfect spacing.'
    },
    {
      icon: Palette,
      title: 'Style Modes',
      description: 'Minimal, Chaos, Symmetry, or Creator mode. One click transforms your design.'
    },
    {
      icon: Layers,
      title: 'Multi-Sticker Composition',
      description: 'Layer, group, and arrange unlimited stickers with smart Z-index control.'
    },
    {
      icon: Sun,
      title: 'Real-Light Presets',
      description: 'Studio, desk, coffee shop, or night mode. See how your stickers look anywhere.'
    },
    {
      icon: Eye,
      title: 'Before / After Slider',
      description: 'Dramatic comparison tool. See the transformation with a simple drag.'
    },
  ]
  
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Product Designer',
      content: 'Finally, a tool that makes sticker visualization actually fun. The magnetic zones are genius!',
      avatar: '👩‍🎨'
    },
    {
      name: 'Marcus Thompson',
      role: 'Sticker Shop Owner',
      content: 'Customer disputes dropped 80% after we started using preview images. Game changer.',
      avatar: '👨‍💼'
    },
    {
      name: 'Yuki Tanaka',
      role: 'Content Creator',
      content: 'The style modes are addictive. I spent an hour just playing with different layouts.',
      avatar: '🎨'
    },
  ]
  
  return (
    <div className="min-h-screen bg-[#09090b] text-white overflow-x-hidden">
      {/* Floating stickers background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <FloatingSticker emoji="⭐" x="5%" y="20%" rotation={15} delay={0.5} scale={0.8} />
        <FloatingSticker emoji="🎯" x="90%" y="30%" rotation={-10} delay={0.7} scale={0.9} />
        <FloatingSticker emoji="💎" x="8%" y="70%" rotation={20} delay={0.9} scale={0.7} />
        <FloatingSticker emoji="🔥" x="85%" y="75%" rotation={-15} delay={1.1} scale={0.8} />
        <FloatingSticker emoji="🌟" x="50%" y="85%" rotation={5} delay={1.3} scale={0.6} />
      </div>
      
      {/* Fixed header */}
      <motion.header 
        style={{ opacity: headerOpacity }}
        className="fixed top-0 inset-x-0 z-50 backdrop-blur-lg bg-zinc-900/80 border-b border-zinc-800/50"
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg">Stix</span>
          </div>
          
          <div className="flex items-center gap-3">
            <Link to="/login">
              <SkeuButton>Sign In</SkeuButton>
            </Link>
            <Link to="/signup">
              <SkeuButton primary>Get Started</SkeuButton>
            </Link>
          </div>
        </div>
      </motion.header>
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20">
        {/* Background gradient */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-purple-500/5" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[128px]" />
        </div>
        
        {/* Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800/50 border border-zinc-700/50 mb-8"
          >
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-zinc-300">Personalized Laptop Visualization</span>
          </motion.div>
          
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="bg-gradient-to-r from-white via-white to-zinc-400 bg-clip-text text-transparent">
              Design Your
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Perfect Laptop
            </span>
          </motion.h1>
          
          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10"
          >
            The premium sticker visualization engine. Place, preview, and perfect your laptop aesthetic before you commit.
          </motion.p>
          
          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/signup">
              <SkeuButton primary className="text-lg px-8 py-4">
                Start Creating Free
                <ArrowRight className="w-5 h-5" />
              </SkeuButton>
            </Link>
            
            <SkeuButton className="text-lg px-8 py-4">
              <Play className="w-5 h-5" />
              Watch Demo
            </SkeuButton>
          </motion.div>
        </div>
        
        {/* Laptop mockup */}
        <motion.div style={{ y: parallaxY }} className="relative z-10 mt-16 w-full max-w-4xl mx-auto px-6">
          <LaptopMockup />
        </motion.div>
        
        <ScrollIndicator />
      </section>
      
      {/* Features Section */}
      <section className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                Feels Like Magic
              </span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Every detail crafted for the perfect creative experience
            </p>
          </motion.div>
          
          {/* Feature grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <FeatureCard key={i} {...feature} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section className="relative py-32 px-6 bg-gradient-to-b from-transparent via-zinc-900/50 to-transparent">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                How It Works
              </span>
            </h2>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Choose Your Laptop', desc: 'Select from 13" to 16" sizes with accurate proportions', icon: Laptop },
              { step: '02', title: 'Place Your Stickers', desc: 'Drag, drop, and let magnetic guides help you', icon: Sticker },
              { step: '03', title: 'Export & Share', desc: 'Generate high-res previews for any purpose', icon: Download },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative"
              >
                <SkeuCard>
                  <div className="p-8 text-center">
                    {/* Step number */}
                    <div className="text-5xl font-bold bg-gradient-to-b from-zinc-600 to-zinc-800 bg-clip-text text-transparent mb-4">
                      {item.step}
                    </div>
                    
                    {/* Icon */}
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-b from-zinc-700 to-zinc-800 flex items-center justify-center shadow-lg">
                      <item.icon className="w-8 h-8 text-blue-400" />
                    </div>
                    
                    <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-zinc-400 text-sm">{item.desc}</p>
                  </div>
                </SkeuCard>
                
                {/* Connector line */}
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 border-t-2 border-dashed border-zinc-700" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                Loved by Creators
              </span>
            </h2>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <Testimonial key={i} {...testimonial} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <SkeuCard glow className="overflow-visible">
              <div className="p-12 md:p-16">
                {/* Floating elements */}
                <motion.div
                  animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -top-8 -left-8 text-5xl"
                >
                  ✨
                </motion.div>
                <motion.div
                  animate={{ y: [0, -10, 0], rotate: [0, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className="absolute -top-8 -right-8 text-5xl"
                >
                  🚀
                </motion.div>
                
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to Create Something Beautiful?
                </h2>
                <p className="text-zinc-400 text-lg mb-8 max-w-xl mx-auto">
                  Join thousands of creators who trust Stix for their laptop visualization needs.
                </p>
                
                <Link to="/signup">
                  <SkeuButton primary className="text-lg px-10 py-4">
                    Get Started Free
                    <ArrowRight className="w-5 h-5" />
                  </SkeuButton>
                </Link>
              </div>
            </SkeuCard>
          </motion.div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="relative border-t border-zinc-800/50 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg">Stix</span>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-zinc-500">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            
            <p className="text-sm text-zinc-600">
              © 2026 Stix. Crafted with precision.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
