import { useEffect, useRef, useState, useCallback, Suspense } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Canvas, useThree, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { useAuthStore, usePreviewStore, useStickerStore, useSavedPreviewsStore, useUIStore } from '../stores'
import { panelVariants, fadeIn, springs, idleConfig, cameraConfig } from '../lib/motion'
import LaptopModel from '../components/3d/LaptopModel'
import StickerMesh from '../components/3d/StickerMesh'
import MagneticZones from '../components/3d/MagneticZones'
import SceneLighting from '../components/3d/SceneLighting'
import LeftPanel from '../components/panels/LeftPanel'
import RightPanel from '../components/panels/RightPanel'
import PreviewHeader from '../components/PreviewHeader'
import BeforeAfterSlider from '../components/BeforeAfterSlider'
import * as THREE from 'three'

// Loading placeholder with smooth fade
const LoadingScreen = () => (
  <motion.div 
    {...fadeIn}
    className="h-screen flex items-center justify-center bg-[#09090b]"
  >
    <div className="text-center">
      <motion.div
        animate={{ 
          opacity: [0.4, 1, 0.4],
          scale: [0.98, 1.02, 0.98]
        }}
        transition={{ 
          duration: 2, 
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-blue-500/20 mx-auto mb-4 flex items-center justify-center"
      >
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500" />
      </motion.div>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-zinc-500 text-sm"
      >
        Preparing your workspace...
      </motion.p>
    </div>
  </motion.div>
)

// Canvas loading fallback
const CanvasLoader = () => (
  <mesh>
    <boxGeometry args={[0.5, 0.5, 0.5]} />
    <meshStandardMaterial color="#27272a" transparent opacity={0.5} />
  </mesh>
)

// Smooth camera reset controller
const CameraController = ({ controlsRef }) => {
  const { camera } = useThree()
  const targetPosition = useRef(new THREE.Vector3(0, 4, 6))
  const isResetting = useRef(false)
  
  useFrame((state, delta) => {
    if (controlsRef.current && isResetting.current) {
      camera.position.lerp(targetPosition.current, cameraConfig.orbitDamping * 2)
      controlsRef.current.target.lerp(new THREE.Vector3(0, 0, 0), cameraConfig.orbitDamping * 2)
      
      if (camera.position.distanceTo(targetPosition.current) < 0.01) {
        isResetting.current = false
      }
    }
  })
  
  return null
}

const PreviewPage = () => {
  const navigate = useNavigate()
  const { previewId } = useParams()
  const [isLoading, setIsLoading] = useState(true)
  const controlsRef = useRef()
  const { loadPreview } = useSavedPreviewsStore()
  const { placedStickers, setActiveSticker, selectedLaptopSize, laptopSizes } = usePreviewStore()
  const { leftPanelOpen, rightPanelOpen } = useUIStore()

  const laptopDimensions = laptopSizes[selectedLaptopSize]

  useEffect(() => {
    // Load saved preview if previewId exists
    if (previewId) {
      loadPreview(previewId)
    }
    
    // Smooth loading transition
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [previewId, loadPreview])

  const handleCanvasClick = useCallback((e) => {
    // Deselect sticker when clicking on empty space
    if (e.target === e.currentTarget) {
      setActiveSticker(null)
    }
  }, [setActiveSticker])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="h-screen flex flex-col bg-[#09090b] overflow-hidden"
    >
      {/* Header */}
      <PreviewHeader />

      {/* Main Content */}
      <div className="flex-1 flex relative overflow-hidden">
        {/* Left Panel */}
        <AnimatePresence mode="wait">
          {leftPanelOpen && (
            <motion.div
              key="left-panel"
              variants={panelVariants.left}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-80 flex-shrink-0 h-full"
            >
              <LeftPanel />
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3D Canvas */}
        <motion.div 
          className="flex-1 canvas-container relative"
          layout
          transition={springs.soft}
        >
          <Canvas
            shadows
            dpr={[1, 2]}
            performance={{ min: 0.5 }}
            gl={{ 
              antialias: true, 
              alpha: true,
              powerPreference: 'high-performance',
              stencil: false,
              depth: true
            }}
            onPointerMissed={() => setActiveSticker(null)}
          >
            <Suspense fallback={<CanvasLoader />}>
              <PerspectiveCamera makeDefault position={[0, 4, 6]} fov={45} />
              
              {/* Scene Lighting with presets */}
              <SceneLighting />

              {/* Camera Controller */}
              <CameraController controlsRef={controlsRef} />

              {/* Laptop Model */}
              <LaptopModel dimensions={laptopDimensions} />
              
              {/* Magnetic Zones (visual guides) */}
              <MagneticZones laptopDimensions={laptopDimensions} />

              {/* Placed Stickers - sorted by zIndex */}
              <AnimatePresence>
                {[...placedStickers].sort((a, b) => (a.zIndex || 0) - (b.zIndex || 0)).map((sticker) => (
                  <StickerMesh
                    key={sticker.id}
                    sticker={sticker}
                    laptopDimensions={laptopDimensions}
                    controlsRef={controlsRef}
                  />
                ))}
              </AnimatePresence>

              {/* Controls with enhanced damping */}
              <OrbitControls
                ref={controlsRef}
                enablePan={false}
                minPolarAngle={0}
                maxPolarAngle={Math.PI}
                minDistance={3}
                maxDistance={12}
                enableDamping={true}
                dampingFactor={0.08}
                rotateSpeed={0.6}
                zoomSpeed={0.8}
              />
            </Suspense>
          </Canvas>

          {/* Before/After Comparison Slider */}
          <BeforeAfterSlider />

          {/* Canvas overlay hints - with fade animation */}
          <AnimatePresence>
            {placedStickers.length === 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <div className="text-center bg-zinc-900/80 backdrop-blur-sm px-6 py-4 rounded-2xl border border-zinc-800/50">
                  <p className="text-zinc-400 text-sm">
                    Select a sticker from the library to place it on the laptop
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Right Panel */}
        <AnimatePresence mode="wait">
          {rightPanelOpen && (
            <motion.div
              key="right-panel"
              variants={panelVariants.right}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-80 flex-shrink-0 h-full"
            >
              <RightPanel />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default PreviewPage
