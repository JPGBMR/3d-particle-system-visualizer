import * as THREE from 'three'

export type ParticleMode = 'explosion' | 'fountain' | 'spiral' | 'galaxy'

export interface ParticleConfig {
  count: number
  size: number
  speed: number
  gravity: number
  mode: ParticleMode
  colorStart: string
  colorEnd: string
  emissiveIntensity: number
  attractMode: 'attract' | 'repel'
}

export interface ParticleState {
  position: THREE.Vector3
  velocity: THREE.Vector3
  color: THREE.Color
}