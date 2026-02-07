import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { usePreviewStore } from '../../stores'
import * as THREE from 'three'

/**
 * MagneticZones - Renders visual guides for magnetic snap zones
 * Only visible when showMagneticZones is enabled
 */
const MagneticZones = ({ laptopDimensions }) => {
  const groupRef = useRef()
  const { showMagneticZones, getMagneticZones, magneticEnabled } = usePreviewStore()
  
  const zones = useMemo(() => getMagneticZones(), [getMagneticZones, laptopDimensions])
  
  // Animate zone visibility
  useFrame((state) => {
    if (!groupRef.current) return
    
    const targetOpacity = showMagneticZones && magneticEnabled ? 0.3 : 0
    groupRef.current.children.forEach(child => {
      if (child.material) {
        child.material.opacity = THREE.MathUtils.lerp(
          child.material.opacity,
          targetOpacity,
          0.1
        )
      }
    })
  })
  
  if (!magneticEnabled) return null
  
  return (
    <group ref={groupRef} position={[0, laptopDimensions.depth / 2 + 0.02, 0]}>
      {zones.map((zone) => (
        <mesh
          key={zone.id}
          position={[zone.position[0], 0.001, zone.position[1]]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[zone.radius * 0.8, zone.radius, 32]} />
          <meshBasicMaterial
            color={zone.isAvoid ? '#ff4444' : '#3b82f6'}
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
      ))}
      
      {/* Center crosshair */}
      {showMagneticZones && (
        <>
          <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.02, 0.3]} />
            <meshBasicMaterial color="#3b82f6" transparent opacity={0.5} />
          </mesh>
          <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.3, 0.02]} />
            <meshBasicMaterial color="#3b82f6" transparent opacity={0.5} />
          </mesh>
        </>
      )}
    </group>
  )
}

export default MagneticZones
