# 3D Particle System Visualizer

An interactive 3D particle system built with React, TypeScript, and Three.js using @react-three/fiber.

## Features

- **Four Particle Modes**: Explosion, Fountain, Spiral, Galaxy
- **Real-time Controls**: Adjust particle count, size, speed, gravity, colors
- **Interactive**: Mouse attracts or repels particles
- **Smooth Animations**: 60fps rendering with instanced meshes

## Tech Stack

- React 18
- TypeScript
- Three.js
- @react-three/fiber
- @react-three/drei
- Vite

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Controls

- **Orbit**: Click and drag to rotate the view
- **Zoom**: Scroll to zoom in/out
- **Mouse Interaction**: Move mouse near particles to attract/repel them

## Customization

Adjust parameters in the control panel:
- **Count**: Number of particles (100-2000)
- **Size**: Particle size
- **Speed**: Animation speed
- **Gravity**: Particle gravity direction and strength
- **Colors**: Start and end colors for gradient
- **Mode**: Different particle behaviors
- **Attract/Repel**: Mouse interaction mode