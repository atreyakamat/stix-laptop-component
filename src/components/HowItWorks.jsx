import { motion } from 'framer-motion'
import { Monitor, Move, Eye } from 'lucide-react'

const steps = [
  {
    icon: Monitor,
    title: 'Select Your Laptop',
    description: 'Choose from 13", 14", 15.6", or 16" sizes',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Move,
    title: 'Position Your Design',
    description: 'Drag, resize, and rotate with precision',
    gradient: 'from-violet-500 to-purple-500'
  },
  {
    icon: Eye,
    title: 'Preview & Confirm',
    description: 'See exactly how it will look',
    gradient: 'from-fuchsia-500 to-pink-500'
  }
]

const HowItWorks = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }

  return (
    <section id="how-it-works" className="py-32 px-4 bg-[#0c0c0e] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-violet-400 tracking-wider uppercase mb-4 block"
          >
            Simple Process
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            How It Works
          </h2>
          <p className="text-lg text-zinc-400 max-w-xl mx-auto">
            Three simple steps to perfect sticker placement
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-3 gap-6 lg:gap-8"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative"
            >
              {/* Card */}
              <div className="relative h-full card-dark rounded-2xl p-8 card-hover overflow-hidden">
                {/* Gradient border on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`} />
                
                {/* Step Number */}
                <div className="flex items-start justify-between mb-8">
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg`}
                  >
                    <step.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  <span className="text-6xl font-bold text-zinc-800 group-hover:text-zinc-700 transition-colors">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  {step.description}
                </p>

                {/* Bottom accent line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${step.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Connector arrows for desktop */}
        <div className="hidden md:flex justify-center mt-12 gap-4">
          {[1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.2 }}
              className="flex items-center"
            >
              <div className="w-20 h-px bg-gradient-to-r from-zinc-700 to-zinc-600" />
              <div className="w-2 h-2 bg-zinc-600 rotate-45 -ml-1" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
