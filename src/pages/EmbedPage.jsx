import { useEffect, useRef, Suspense } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { usePreviewStore, useStickerStore } from '../stores'
import LaptopModel from '../components/3d/LaptopModel'
import StickerMesh from '../components/3d/StickerMesh'
import SceneLighting from '../components/3d/SceneLighting'

/**
 * Embeddable version of the sticker preview
 * - No authentication required
 * - No header/footer
 * - PostMessage API for parent communication
 * - URL parameters for configuration
 */
const EmbedPage = () => {
  const [searchParams] = useSearchParams()
  const controlsRef = useRef()
  
  const { 
    setLaptopSize, 
    selectedLaptopSize, 
    laptopSizes,
    placedStickers,
    addPlacedSticker,
    clearPlacedStickers
  } = usePreviewStore()
  
  const { addSticker } = useStickerStore()
  
  const laptopDimensions = laptopSizes[selectedLaptopSize]
  
  useEffect(() => {
    // Load configuration from URL parameters
    const stickerUrl = searchParams.get('sticker')
    const laptopSize = searchParams.get('laptopSize')
    const theme = searchParams.get('theme')
    
    // Set laptop size (13", 14", 15.6", 16")
    if (laptopSize && ['13', '14', '15', '16'].includes(laptopSize)) {
      const sizeMap = {
        '13': '13"',
        '14': '14"',
        '15': '15.6"',
        '16': '16"'
      }
      setLaptopSize(sizeMap[laptopSize])
    }
    
    // Add sticker if URL provided
    if (stickerUrl) {
      clearPlacedStickers()
      const newSticker = addSticker({
        name: 'Embed Sticker',
        src: stickerUrl,
        category: 'Custom'
      })
      addPlacedSticker(newSticker)
    }
    
    // Set theme
    if (theme) {
      document.documentElement.classList.toggle('dark', theme === 'dark')
    }
    
    // PostMessage API for parent-child communication
    const handleMessage = (event) => {
      // Verify origin if needed
      // if (event.origin !== 'https://your-domain.com') return
      
      const { type, data } = event.data
      
      switch (type) {
        case 'SET_STICKER':
          if (data.url) {
            clearPlacedStickers()
            const newSticker = addSticker({
              name: 'Embed Sticker',
              src: data.url,
              category: 'Custom'
            })
            addPlacedSticker(newSticker)
          }
          break
          
        case 'SET_LAPTOP_SIZE':
          if (data.size) {
            const sizeMap = {
              '13': '13"',
              '14': '14"',
              '15': '15.6"',
              '16': '16"'
            }
            setLaptopSize(sizeMap[data.size.toString()])
          }
          break
          
        case 'GET_STATE':
          // Send current state back to parent
          const state = usePreviewStore.getState()
          window.parent.postMessage({
            type: 'STATE_UPDATE',
            data: {
              laptopSize: state.selectedLaptopSize,
              stickersCount: state.placedStickers.length,
              stickers: state.placedStickers
            }
          }, '*')
          break
          
        default:
          break
      }
    }
    
    window.addEventListener('message', handleMessage)
    
    // Notify parent that embed is ready
    window.parent.postMessage({ type: 'EMBED_READY' }, '*')
    
    return () => {
      window.removeEventListener('message', handleMessage)
    }
  }, [searchParams, setLaptopSize, addSticker, addPlacedSticker, clearPlacedStickers])
  
  // Send state updates to parent whenever stickers change
  useEffect(() => {
    const unsubscribe = usePreviewStore.subscribe((state) => {
      window.parent.postMessage({
        type: 'STATE_UPDATE',
        data: {
          laptopSize: state.selectedLaptopSize,
          stickersCount: state.placedStickers.length,
          stickers: state.placedStickers
        }
      }, '*')
    })
    
    return unsubscribe
  }, [])
  
  return (
    <div className="w-full h-screen bg-[#09090b] overflow-hidden">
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
      >
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 4, 6]} fov={50} />
          
          <OrbitControls
            ref={controlsRef}
            enableDamping
            dampingFactor={0.08}
            minDistance={3}
            maxDistance={12}
            minPolarAngle={0}
            maxPolarAngle={Math.PI}
            enablePan={false}
            rotateSpeed={0.6}
            zoomSpeed={0.8}
            target={[0, 0, 0]}
          />
          
          <SceneLighting />
          
          <LaptopModel dimensions={laptopDimensions} />
          
          {placedStickers.map((sticker) => (
            <StickerMesh
              key={sticker.id}
              sticker={sticker}
              laptopDimensions={laptopDimensions}
              controlsRef={controlsRef}
            />
          ))}
        </Suspense>
      </Canvas>
    </div>
  )
}

export default EmbedPage
