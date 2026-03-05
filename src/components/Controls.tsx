import { ParticleConfig } from '../types'

interface ControlsProps {
  config: ParticleConfig
  setConfig: React.Dispatch<React.SetStateAction<ParticleConfig>>
  paused: boolean
  setPaused: (paused: boolean) => void
  onReset: () => void
}

function Controls({ config, setConfig, paused, setPaused, onReset }: ControlsProps) {
  const updateConfig = <K extends keyof ParticleConfig>(key: K, value: ParticleConfig[K]) => {
    setConfig(prev => ({ ...prev, [key]: value }))
  }
  
  return (
    <div className="controls">
      <h2>Particle Controls</h2>
      
      <div className="control-group">
        <label>Count <span className="value-display">{config.count}</span></label>
        <input
          type="range"
          min={100}
          max={2000}
          step={100}
          value={config.count}
          onChange={(e) => updateConfig('count', parseInt(e.target.value))}
        />
      </div>
      
      <div className="control-group">
        <label>Size <span className="value-display">{config.size.toFixed(2)}</span></label>
        <input
          type="range"
          min={0.01}
          max={0.5}
          step={0.01}
          value={config.size}
          onChange={(e) => updateConfig('size', parseFloat(e.target.value))}
        />
      </div>
      
      <div className="control-group">
        <label>Speed <span className="value-display">{config.speed.toFixed(1)}</span></label>
        <input
          type="range"
          min={0.1}
          max={3}
          step={0.1}
          value={config.speed}
          onChange={(e) => updateConfig('speed', parseFloat(e.target.value))}
        />
      </div>
      
      <div className="control-group">
        <label>Gravity <span className="value-display">{config.gravity.toFixed(1)}</span></label>
        <input
          type="range"
          min={-2}
          max={2}
          step={0.1}
          value={config.gravity}
          onChange={(e) => updateConfig('gravity', parseFloat(e.target.value))}
        />
      </div>
      
      <div className="control-group">
        <label>Emissive Intensity <span className="value-display">{config.emissiveIntensity.toFixed(1)}</span></label>
        <input
          type="range"
          min={0}
          max={2}
          step={0.1}
          value={config.emissiveIntensity}
          onChange={(e) => updateConfig('emissiveIntensity', parseFloat(e.target.value))}
        />
      </div>
      
      <div className="control-group">
        <label>Start Color</label>
        <input
          type="color"
          value={config.colorStart}
          onChange={(e) => updateConfig('colorStart', e.target.value)}
        />
      </div>
      
      <div className="control-group">
        <label>End Color</label>
        <input
          type="color"
          value={config.colorEnd}
          onChange={(e) => updateConfig('colorEnd', e.target.value)}
        />
      </div>
      
      <div className="control-group">
        <label>Mode</label>
        <div className="mode-selector">
          {['explosion', 'fountain', 'spiral', 'galaxy'].map(mode => (
            <button
              key={mode}
              className={`mode-btn ${config.mode === mode ? 'active' : ''}`}
              onClick={() => updateConfig('mode', mode as typeof config.mode)}
            >
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </button>
          ))}
        </div>
      </div>
      
      <div className="control-group">
        <label>Mouse Interaction</label>
        <div className="attract-toggle">
          <button
            className={`attract-btn ${config.attractMode === 'attract' ? 'active' : ''}`}
            onClick={() => updateConfig('attractMode', 'attract')}
          >
            Attract
          </button>
          <button
            className={`attract-btn ${config.attractMode === 'repel' ? 'active' : ''}`}
            onClick={() => updateConfig('attractMode', 'repel')}
          >
            Repel
          </button>
        </div>
      </div>
      
      <div className="action-buttons">
        <button
          className="action-btn primary"
          onClick={() => setPaused(!paused)}
        >
          {paused ? 'Play' : 'Pause'}
        </button>
        <button
          className="action-btn secondary"
          onClick={onReset}
        >
          Reset
        </button>
      </div>
    </div>
  )
}

export default Controls