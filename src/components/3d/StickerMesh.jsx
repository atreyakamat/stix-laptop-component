import { useRef, useState, useEffect, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import { usePreviewStore } from '../../stores'
import { lerpFactors, idleConfig } from '../../lib/motion'
import { calculateMagneticPull } from '../../lib/magneticZones'
import * as THREE from 'three'

const StickerMesh = ({ sticker, laptopDimensions }) => {
  const meshRef = useRef()
  const shadowRef = useRef()
  const glowRef = useRef()
  const snapIndicatorRef = useRef()
  
  const [isDragging, setIsDragging] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [nearestZone, setNearestZone] = useState(null)
  const dragStartPos = useRef(new THREE.Vector3())
  const targetPosition = useRef(new THREE.Vector3(...sticker.position))
  const currentScale = useRef(1)
  const currentLift = useRef(0)
  const velocityRef = useRef(new THREE.Vector3())
  
  const { 
    activeStickerId, 
    setActiveSticker, 
    updatePlacedSticker, 
    magneticEnabled,
    getMagneticZones 
  } = usePreviewStore()
  const { camera, gl } = useThree()

  const isActive = activeStickerId === sticker.id
  const texture = useTexture(sticker.src)
  
  // Get magnetic zones
  const magneticZones = useMemo(() => getMagneticZones(), [getMagneticZones, laptopDimensions])

  // Configure texture
  useEffect(() => {
    if (texture) {
      texture.colorSpace = THREE.SRGBColorSpace
      texture.minFilter = THREE.LinearFilter
      texture.magFilter = THREE.LinearFilter
    }
  }, [texture])

  // Memoize dimensions
  const dimensions = useMemo(() => {
    const aspectRatio = texture ? texture.image.width / texture.image.height : 1
    const baseSize = 0.6
    return {
      width: baseSize * sticker.scale * aspectRatio,
      height: baseSize * sticker.scale
    }
  }, [texture, sticker.scale])

  // Smooth animation loop
  useFrame((state, delta) => {
    if (!meshRef.current) return

    // === POSITION INTERPOLATION WITH INERTIA ===
    const targetPos = targetPosition.current
    const currentPos = meshRef.current.position
    
    // During drag: faster response
    // After drag: smooth settling with momentum
    const lerpFactor = isDragging ? lerpFactors.fast : lerpFactors.default
    
    // Calculate velocity for momentum
    if (!isDragging) {
      velocityRef.current.subVectors(targetPos, currentPos).multiplyScalar(lerpFactor)
    }
    
    currentPos.lerp(targetPos, lerpFactor)
    
    // === SCALE ANIMATION ===
    // Target scale based on state
    let targetScale = 1
    if (isDragging) {
      targetScale = 1.08 // Lift effect
    } else if (isHovered || isActive) {
      targetScale = 1.03
    }
    
    currentScale.current = THREE.MathUtils.lerp(
      currentScale.current, 
      targetScale, 
      lerpFactors.fast
    )
    meshRef.current.scale.setScalar(currentScale.current)
    
    // === LIFT EFFECT (Y offset illusion) ===
    let targetLift = 0
    if (isDragging) {
      targetLift = 0.08 // Lift up during drag
    } else if (isHovered) {
      targetLift = 0.02
    }
    
    currentLift.current = THREE.MathUtils.lerp(
      currentLift.current,
      targetLift,
      lerpFactors.default
    )
    
    // === ROTATION ===
    const targetRotation = THREE.MathUtils.degToRad(sticker.rotation[2] || 0)
    meshRef.current.rotation.z = THREE.MathUtils.lerp(
      meshRef.current.rotation.z,
      targetRotation,
      lerpFactors.default
    )
    
    // === SHADOW ANIMATION ===
    if (shadowRef.current) {
      // Shadow gets larger/softer when lifted
      const shadowScale = 1 + currentLift.current * 3
      shadowRef.current.scale.setScalar(shadowScale)
      shadowRef.current.material.opacity = THREE.MathUtils.lerp(
        shadowRef.current.material.opacity,
        isDragging ? 0.4 : 0.2,
        lerpFactors.default
      )
    }
    
    // === SELECTION GLOW ===
    if (glowRef.current) {
      const targetOpacity = isActive ? 0.4 : 0
      glowRef.current.material.opacity = THREE.MathUtils.lerp(
        glowRef.current.material.opacity,
        targetOpacity,
        lerpFactors.default
      )
    }
  })

  const handlePointerDown = (e) => {
    e.stopPropagation()
    setIsDragging(true)
    setActiveSticker(sticker.id)
    dragStartPos.current.copy(e.point)
    gl.domElement.style.cursor = 'grabbing'
  }

  const handlePointerUp = (e) => {
    if (isDragging) {
      setIsDragging(false)
      setNearestZone(null)
      gl.domElement.style.cursor = isHovered ? 'grab' : 'auto'
      
      // If near a magnetic zone, snap to it
      if (magneticEnabled && nearestZone) {
        const snapPos = nearestZone.position
        targetPosition.current.set(snapPos[0], sticker.position[1], snapPos[1])
      }
      
      // Update store with final position (settling animation continues visually)
      updatePlacedSticker(sticker.id, {
        position: [targetPosition.current.x, sticker.position[1], targetPosition.current.z]
      })
    }
  }

  const handlePointerMove = (e) => {
    if (isDragging) {
      e.stopPropagation()
      
      // Project mouse to laptop surface plane
      const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -laptopDimensions.depth / 2 - 0.01)
      const raycaster = new THREE.Raycaster()
      const mouse = new THREE.Vector2(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      )
      
      raycaster.setFromCamera(mouse, camera)
      const intersection = new THREE.Vector3()
      raycaster.ray.intersectPlane(plane, intersection)
      
      if (intersection) {
        // Clamp to laptop bounds with soft edges
        const maxX = laptopDimensions.width / 2 - dimensions.width / 2
        const maxZ = laptopDimensions.height / 2 - dimensions.height / 2
        
        // Soft clamp - resistance at edges
        const softClamp = (value, min, max) => {
          if (value < min) {
            const overshoot = min - value
            return min - overshoot * 0.3 // Allow slight overshoot with resistance
          }
          if (value > max) {
            const overshoot = value - max
            return max + overshoot * 0.3
          }
          return value
        }
        
        let newX = softClamp(intersection.x, -maxX, maxX)
        let newZ = softClamp(intersection.z, -maxZ, maxZ)
        
        // Apply magnetic pull
        if (magneticEnabled) {
          const pull = calculateMagneticPull(
            { x: newX, z: newZ },
            magneticZones,
            true
          )
          
          newX += pull.x
          newZ += pull.z
          setNearestZone(pull.nearestZone)
        }
        
        // Update target (visual interpolation happens in useFrame)
        targetPosition.current.set(newX, sticker.position[1], newZ)
      }
    }
  }

  return (
    <group position={[0, laptopDimensions.depth / 2 + 0.01 + currentLift.current, 0]}>
      {/* Drop shadow */}
      <mesh
        ref={shadowRef}
        position={[sticker.position[0], -0.005, sticker.position[2]]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[dimensions.width * 1.2, dimensions.height * 1.2]} />
        <meshBasicMaterial
          color="#000000"
          transparent
          opacity={0.2}
          depthWrite={false}
        />
      </mesh>

      {/* Main sticker */}
      <mesh
        ref={meshRef}
        position={sticker.position}
        rotation={[-Math.PI / 2, 0, 0]}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onPointerMove={handlePointerMove}
        onPointerEnter={() => {
          setIsHovered(true)
          if (!isDragging) {
            gl.domElement.style.cursor = 'grab'
          }
        }}
        onPointerOut={() => {
          setIsHovered(false)
          if (!isDragging) {
            gl.domElement.style.cursor = 'auto'
          }
        }}
        castShadow
      >
        <planeGeometry args={[dimensions.width, dimensions.height]} />
        <meshStandardMaterial
          map={texture}
          transparent
          alphaTest={0.1}
          side={THREE.DoubleSide}
          metalness={0.05}
          roughness={0.9}
          envMapIntensity={0.3}
        />
      </mesh>

      {/* Selection glow ring */}
      <mesh
        ref={glowRef}
        position={[sticker.position[0], 0.003, sticker.position[2]]}
        rotation={[-Math.PI / 2, 0, THREE.MathUtils.degToRad(sticker.rotation[2] || 0)]}
      >
        <ringGeometry args={[
          Math.max(dimensions.width, dimensions.height) * 0.55,
          Math.max(dimensions.width, dimensions.height) * 0.6,
          32
        ]} />
        <meshBasicMaterial
          color="#3b82f6"
          transparent
          opacity={0}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}

export default StickerMesh
