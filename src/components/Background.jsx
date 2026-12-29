import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

const NODES = [
  { position: [0.6, 1.9, -3], color: '#6d5dfc', scale: 1.2, speed: 0.2 },
  { position: [4, -1, 0], color: '#f97316', scale: 0.8, speed: -0.3 },
  { position: [3, -6, -5], color: '#b57bff', scale: 1.5, speed: 0.15 },
  { position: [0, -16, -8], color: '#0ea5e9', scale: 2.5, speed: 0.1 },
]

function Stars() {
  const positions = useMemo(() => {
    const values = new Float32Array(500 * 3)
    // eslint-disable-next-line react-hooks/purity -- the stars are placed once
    for (let i = 0; i < values.length; i++) values[i] = (Math.random() - 0.5) * 20
    return values
  }, [])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#8b7dff" size={0.04} transparent opacity={0.6} depthWrite={false} />
    </points>
  )
}

function Node({ position, color, scale, speed }) {
  const ref = useRef()
  useFrame((state, delta) => {
    ref.current.rotation.x += delta * speed
    ref.current.rotation.y += delta * speed * 1.5
  })

  return (
    <mesh ref={ref} position={position} scale={scale}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial color={color} wireframe transparent opacity={0.35} />
    </mesh>
  )
}

// The scene turns and moves closer as the page is scrolled
function Scene() {
  const ref = useRef()
  useFrame((state, delta) => {
    const page = document.documentElement
    const progress = window.scrollY / Math.max(1, page.scrollHeight - window.innerHeight)
    const ease = 1 - Math.exp(-3 * delta)
    const { rotation, position } = ref.current
    rotation.x += (progress * Math.PI * 1.5 - rotation.x) * ease
    rotation.y += (progress * Math.PI * -0.5 - rotation.y) * ease
    position.z += (progress * 8 - 2 - position.z) * ease
  })

  return (
    <group ref={ref}>
      <Stars />
      {NODES.map(node => <Node key={node.color} {...node} />)}
    </group>
  )
}

export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={1}>
        <Scene />
      </Canvas>
    </div>
  )
}
