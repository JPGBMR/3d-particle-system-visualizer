import { useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import ParticleSystem from './components/ParticleSystem'
import Controls from './components/Controls'
import { ParticleConfig } from './types'

const initialConfig: ParticleConfig = {
  count: 500,
  size: 0.1,
  speed: 1,
  gravity: 0.5,
  mode: 'explosion',
  colorStart: '#ff6b6b',
  colorEnd: '#4ecdc4',
  emissiveIntensity: 0.5,
  attractMode: 'attract'
}

function App() {
  const [config, setConfig] = useState<ParticleConfig>(initialConfig)
  const [paused, setPaused] = useState(false)

  return (
    <div className="app-container">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <Suspense fallback={null}>
          <ParticleSystem config={config} paused={paused} />
        </Suspense>
        <OrbitControls />
      </Canvas>
      <Controls
        config={config}
        setConfig={setConfig}
        paused={paused}
        setPaused={setPaused}
        onReset={() => setConfig(initialConfig)}
      />
    </div>
  )
}

export default App