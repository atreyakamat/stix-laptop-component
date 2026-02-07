import { useRef, useMemo, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Environment, ContactShadows } from '@react-three/drei'
import { usePreviewStore } from '../../stores'
import { getLightingPreset, interpolateLighting, LIGHTING_PRESETS } from '../../lib/lightingPresets'
import * as THREE from 'three'

/**
 * SceneLighting - Manages all scene lighting with smooth preset transitions
 */
const SceneLighting = () => {
  const keyLightRef = useRef()
  const fillLightRef = useRef()
  const rimLightRef = useRef()
  const ambientRef = useRef()
  const shadowRef = useRef()
  
  const { lightingPreset } = usePreviewStore()
  const [prevPreset, setPrevPreset] = useState(lightingPreset)
  const [transitionProgress, setTransitionProgress] = useState(1)
  
  const currentConfig = useMemo(() => getLightingPreset(lightingPreset), [lightingPreset])
  const prevConfig = useMemo(() => getLightingPreset(prevPreset), [prevPreset])
  
  // Handle preset changes
  useEffect(() => {
    if (lightingPreset !== prevPreset) {
      setTransitionProgress(0)
    }
  }, [lightingPreset, prevPreset])
  
  // Animate lighting transitions
  useFrame((state, delta) => {
    if (transitionProgress < 1) {
      const newProgress = Math.min(transitionProgress + delta * 1.5, 1)
      setTransitionProgress(newProgress)
      
      if (newProgress >= 1) {
        setPrevPreset(lightingPreset)
      }
    }
    
    // Interpolate settings
    const settings = transitionProgress < 1 
      ? interpolateLighting(prevConfig, currentConfig, easeOutCubic(transitionProgress))
      : currentConfig.settings
    
    // Apply to lights
    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        ambientRef.current.intensity,
        settings.ambientIntensity,
        0.1
      )
      ambientRef.current.color.set(settings.ambientColor)
    }
    
    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(
        keyLightRef.current.intensity,
        settings.keyLightIntensity,
        0.1
      )
      keyLightRef.current.color.set(settings.keyLightColor)
      
      // Subtle breathing animation
      const breathe = Math.sin(state.clock.elapsedTime * 0.3) * 0.03
      keyLightRef.current.intensity += breathe
    }
    
    if (fillLightRef.current) {
      fillLightRef.current.intensity = THREE.MathUtils.lerp(
        fillLightRef.current.intensity,
        settings.fillLightIntensity,
        0.1
      )
      fillLightRef.current.color.set(settings.fillLightColor)
    }
    
    if (rimLightRef.current) {
      rimLightRef.current.intensity = THREE.MathUtils.lerp(
        rimLightRef.current.intensity,
        settings.rimLightIntensity || 0.2,
        0.1
      )
    }
    
    if (shadowRef.current) {
      shadowRef.current.opacity = THREE.MathUtils.lerp(
        shadowRef.current.opacity,
        settings.shadowOpacity,
        0.08
      )
    }
  })
  
  const settings = currentConfig.settings
  
  return (
    <>
      {/* Ambient light */}
      <ambientLight
        ref={ambientRef}
        intensity={settings.ambientIntensity}
        color={settings.ambientColor}
      />
      
      {/* Key light (main) */}
      <directionalLight
        ref={keyLightRef}
        position={settings.keyLightPosition}
        intensity={settings.keyLightIntensity}
        color={settings.keyLightColor}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={20}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0001}
      />
      
      {/* Fill light */}
      <directionalLight
        ref={fillLightRef}
        position={settings.fillLightPosition}
        intensity={settings.fillLightIntensity}
        color={settings.fillLightColor}
      />
      
      {/* Rim light */}
      <directionalLight
        ref={rimLightRef}
        position={settings.rimLightPosition}
        intensity={settings.rimLightIntensity}
        color={settings.rimLightColor}
      />
      
      {/* Point light for highlights */}
      <pointLight 
        position={[0, 10, 0]} 
        intensity={0.2}
        color="#ffffff"
      />
      
      {/* Environment map */}
      <Environment 
        preset={currentConfig.environment || 'city'} 
        environmentIntensity={settings.envMapIntensity}
      />
      
      {/* Contact shadows */}
      <ContactShadows
        ref={shadowRef}
        position={[0, -0.01, 0]}
        opacity={settings.shadowOpacity}
        scale={10}
        blur={settings.shadowBlur}
        far={4}
        color={settings.shadowColor}
      />
    </>
  )
}

// Easing function
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

export default SceneLighting
