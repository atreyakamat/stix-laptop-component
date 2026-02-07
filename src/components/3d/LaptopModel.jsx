import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { idleConfig, lerpFactors } from '../../lib/motion'
import * as THREE from 'three'

const LaptopModel = ({ dimensions }) => {
  const groupRef = useRef()
  const targetY = useRef(0)
  const currentY = useRef(0)
  const { width, height, depth } = dimensions

  // Memoize materials for performance
  const materials = useMemo(() => ({
    shell: new THREE.MeshStandardMaterial({
      color: '#525252',
      metalness: 0.85,
      roughness: 0.15,
      envMapIntensity: 0.8,
    }),
    bezel: new THREE.MeshStandardMaterial({
      color: '#1a1a1a',
      metalness: 0.3,
      roughness: 0.85,
    }),
    screen: new THREE.MeshStandardMaterial({
      color: '#0a0a0a',
      metalness: 0.05,
      roughness: 0.95,
      envMapIntensity: 0.2,
    }),
    logo: new THREE.MeshStandardMaterial({
      color: '#4a4a4a',
      metalness: 0.95,
      roughness: 0.2,
      transparent: true,
      opacity: 0.6,
    }),
    hinge: new THREE.MeshStandardMaterial({
      color: '#404040',
      metalness: 0.75,
      roughness: 0.25,
    }),
  }), [])

  // Smooth idle floating animation
  useFrame((state) => {
    if (groupRef.current) {
      // Calculate target float position using sine wave
      const time = state.clock.elapsedTime * idleConfig.floatSpeed
      targetY.current = Math.sin(time) * idleConfig.floatAmplitude
      
      // Smooth interpolation to target (no instant jumps)
      currentY.current = THREE.MathUtils.lerp(
        currentY.current,
        targetY.current,
        lerpFactors.verySlow
      )
      
      groupRef.current.position.y = currentY.current
      
      // Very subtle rotation breathing
      groupRef.current.rotation.x = Math.sin(time * 0.7) * 0.003
      groupRef.current.rotation.z = Math.cos(time * 0.5) * 0.002
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Laptop Lid (main surface for stickers) */}
      <group position={[0, depth / 2, 0]}>
        {/* Outer shell - with slight bevel effect */}
        <RoundedBox
          args={[width, depth, height]}
          radius={0.06}
          smoothness={4}
          castShadow
          receiveShadow
          material={materials.shell}
        />

        {/* Inner bezel frame */}
        <RoundedBox
          args={[width - 0.12, depth + 0.001, height - 0.12]}
          radius={0.04}
          smoothness={4}
          position={[0, 0.001, 0]}
          material={materials.bezel}
        />

        {/* Screen surface - slightly recessed */}
        <RoundedBox
          args={[width - 0.22, depth + 0.002, height - 0.22]}
          radius={0.025}
          smoothness={4}
          position={[0, 0.002, 0]}
          material={materials.screen}
        />

        {/* Center logo area with subtle glow */}
        <mesh 
          position={[0, depth / 2 + 0.004, 0]} 
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <circleGeometry args={[0.12, 32]} />
          <meshStandardMaterial {...materials.logo} />
        </mesh>
        
        {/* Subtle edge highlight - top */}
        <mesh position={[0, depth / 2 + 0.003, -height / 2 + 0.03]}>
          <boxGeometry args={[width - 0.1, 0.002, 0.01]} />
          <meshStandardMaterial
            color="#6a6a6a"
            metalness={0.9}
            roughness={0.1}
            transparent
            opacity={0.4}
          />
        </mesh>
      </group>

      {/* Laptop Base/Hinge area */}
      <group position={[0, 0, -height / 2 - 0.05]}>
        {/* Hinge cylinder effect */}
        <RoundedBox
          args={[width * 0.75, 0.07, 0.12]}
          radius={0.025}
          smoothness={4}
          castShadow
          material={materials.hinge}
        />
        
        {/* Hinge accent lines */}
        <mesh position={[0, 0, 0.04]}>
          <boxGeometry args={[width * 0.6, 0.003, 0.02]} />
          <meshStandardMaterial
            color="#5a5a5a"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </group>
    </group>
  )
}

export default LaptopModel
