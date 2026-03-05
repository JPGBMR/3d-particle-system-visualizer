import { useRef, useMemo, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { ParticleConfig } from '../types'

interface ParticleSystemProps {
  config: ParticleConfig
  paused: boolean
}

interface ParticleData {
  position: THREE.Vector3
  velocity: THREE.Vector3
  basePosition: THREE.Vector3
  offset: number
}

function ParticleSystem({ config, paused }: ParticleSystemProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const { camera, pointer } = useThree()
  
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const color = useMemo(() => new THREE.Color(), [])
  
  const startColor = useMemo(() => new THREE.Color(config.colorStart), [config.colorStart, config.count])
  const endColor = useMemo(() => new THREE.Color(config.colorEnd), [config.colorEnd, config.count])
  
  const particles = useMemo(() => {
    const data: ParticleData[] = []
    for (let i = 0; i < config.count; i++) {
      data.push({
        position: new THREE.Vector3(),
        velocity: new THREE.Vector3(),
        basePosition: new THREE.Vector3(),
        offset: Math.random() * Math.PI * 2
      })
    }
    return data
  }, [config.count])
  
  useEffect(() => {
    if (!meshRef.current) return
    
    particles.forEach((particle, i) => {
      initializeParticle(particle, i, config)
    })
  }, [config.mode, config.count])
  
  const initializeParticle = (particle: ParticleData, index: number, cfg: ParticleConfig) => {
    const angle = (index / cfg.count) * Math.PI * 2
    const radius = Math.random() * 2
    
    switch (cfg.mode) {
      case 'explosion':
        particle.position.set(
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.5
        )
        particle.velocity.set(
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2
        ).normalize().multiplyScalar(cfg.speed)
        particle.basePosition.copy(particle.position)
        break
        
      case 'fountain':
        particle.position.set(
          (Math.random() - 0.5) * 0.3,
          0,
          (Math.random() - 0.5) * 0.3
        )
        particle.velocity.set(
          (Math.random() - 0.5) * 0.5,
          Math.random() * cfg.speed * 2 + 1,
          (Math.random() - 0.5) * 0.5
        )
        particle.basePosition.set(0, 0, 0)
        break
        
      case 'spiral':
        particle.position.set(
          Math.cos(angle + index * 0.01) * radius,
          (index / cfg.count - 0.5) * 4,
          Math.sin(angle + index * 0.01) * radius
        )
        particle.velocity.set(0, 0, 0)
        particle.basePosition.copy(particle.position)
        break
        
      case 'galaxy':
        const armCount = 3
        const arm = index % armCount
        const armAngle = (arm / armCount) * Math.PI * 2
        const spiralAngle = angle * 3 + index * 0.02
        const spiralRadius = radius * 2
        particle.position.set(
          Math.cos(spiralAngle + armAngle) * spiralRadius,
          (Math.random() - 0.5) * 0.3,
          Math.sin(spiralAngle + armAngle) * spiralRadius
        )
        particle.velocity.set(0, 0, 0)
        particle.basePosition.copy(particle.position)
        break
    }
  }
  
  useFrame((state, delta) => {
    if (!meshRef.current || paused) return
    
    const time = state.clock.elapsedTime
    const mousePos = new THREE.Vector3(
      pointer.x * 10,
      pointer.y * 10,
      5
    )
    
    particles.forEach((particle, i) => {
      switch (config.mode) {
        case 'explosion':
          particle.velocity.y -= config.gravity * delta
          particle.position.add(particle.velocity.clone().multiplyScalar(delta))
          
          if (particle.position.length() > 15) {
            initializeParticle(particle, i, config)
          }
          break
          
        case 'fountain':
          particle.velocity.y -= config.gravity * delta * 0.5
          particle.position.add(particle.velocity.clone().multiplyScalar(delta))
          
          if (particle.position.y < -3) {
            initializeParticle(particle, i, config)
          }
          break
          
        case 'spiral':
          const rotSpeed = config.speed * 0.5
          const x = particle.basePosition.x * Math.cos(rotSpeed * time) - particle.basePosition.z * Math.sin(rotSpeed * time)
          const z = particle.basePosition.x * Math.sin(rotSpeed * time) + particle.basePosition.z * Math.cos(rotSpeed * time)
          particle.position.set(x, particle.basePosition.y, z)
          break
          
        case 'galaxy':
          const galaxyRotSpeed = config.speed * 0.3
          const gx = particle.basePosition.x * Math.cos(galaxyRotSpeed * time) - particle.basePosition.z * Math.sin(galaxyRotSpeed * time)
          const gz = particle.basePosition.x * Math.sin(galaxyRotSpeed * time) + particle.basePosition.z * Math.cos(galaxyRotSpeed * time)
          particle.position.set(gx, particle.basePosition.y + Math.sin(time + particle.offset) * 0.2, gz)
          break
      }
      
      const toMouse = mousePos.clone().sub(particle.position)
      const dist = toMouse.length()
      if (dist < 5 && dist > 0.1) {
        const force = config.attractMode === 'attract' ? 1 : -1
        toMouse.normalize().multiplyScalar(force * delta * 3)
        particle.position.add(toMouse)
      }
      
      dummy.position.copy(particle.position)
      dummy.scale.setScalar(config.size)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
      
      const t = (Math.sin(time * 2 + particle.offset) + 1) / 2
      color.lerpColors(startColor, endColor, t)
      meshRef.current.setColorAt(i, color)
    })
    
    meshRef.current.instanceMatrix.needsUpdate = true
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true
    }
  })
  
  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, config.count]}
      frustumCulled={false}
    >
      <sphereGeometry args={[1, 16, 16]} />
      <meshStandardMaterial
        emissive="#ffffff"
        emissiveIntensity={config.emissiveIntensity}
        toneMapped={false}
      />
    </instancedMesh>
  )
}

export default ParticleSystem