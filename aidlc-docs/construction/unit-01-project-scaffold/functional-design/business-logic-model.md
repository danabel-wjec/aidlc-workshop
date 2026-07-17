# UNIT-01: Project Scaffold — Business Logic Model

## Overview
UNIT-01 has no runtime business logic. Its purpose is to establish the project skeleton: build tooling, static HTML shell, shared type definitions, and tunable game configuration constants.

## Configuration Model

The game's physics and visual behaviour is governed by a single configuration object. All values are constants — they do not change at runtime.

```typescript
// src/config/game.config.ts
export const GameConfig = {
  // Canvas
  canvasWidth: 480,       // px — base game width
  canvasHeight: 640,      // px — base game height

  // Physics
  gravity: 1200,          // px/s² — downward acceleration
  flapImpulse: 380,       // px/s — upward velocity on flap
  terminalVelocity: 600,  // px/s — maximum downward speed

  // Ghosty
  ghostyX: 80,            // px — fixed horizontal position
  ghostyWidth: 48,        // px
  ghostyHeight: 48,       // px
  ghostyStartY: 280,      // px — vertical start position

  // Walls
  wallWidth: 60,          // px — horizontal thickness of each wall
  wallGapHeight: 180,     // px — gap between upper and lower wall (casual/easy)
  wallScrollSpeed: 160,   // px/s — wall scroll speed (casual/easy)
  wallSpawnInterval: 1.6, // seconds between new wall pair spawns
  wallMinGapY: 60,        // px from top — minimum gap top position
  wallMaxGapY: 400,       // px from top — maximum gap top position

  // Parallax background
  parallaxSpeed: 40,      // px/s — background scroll speed

  // Score
  scoreStorageKey: 'flappyKiro_highScore',

  // Font
  arcadeFont: '"Press Start 2P", monospace',
  scoreFontSize: 14,      // px
  uiFontSize: 16,         // px
  titleFontSize: 28,      // px
} as const
```

## Shared Type Definitions

```typescript
// src/types/index.ts

export type GameState = 'SPLASH' | 'PLAYING' | 'GAME_OVER'
export type GameAction = 'FLAP' | 'CONFIRM'

export interface Rect {
  x: number
  y: number
  width: number
  height: number
}

export interface GhostyState {
  x: number
  y: number
  velocityY: number
  width: number
  height: number
}

export interface WallPair {
  id: number
  x: number
  gapY: number
  gapHeight: number
  width: number
  scored: boolean
}

export interface PhysicsConfig {
  gravity: number
  flapImpulse: number
  terminalVelocity: number
  canvasHeight: number
  ghostyX: number
  ghostyWidth: number
  ghostyHeight: number
  ghostyStartY: number
}

export interface WallConfig {
  canvasWidth: number
  canvasHeight: number
  wallWidth: number
  gapHeight: number
  spawnInterval: number
  scrollSpeed: number
  minGapY: number
  maxGapY: number
}

export interface RenderConfig {
  canvasWidth: number
  canvasHeight: number
  wallWidth: number
  ghostyWidth: number
  ghostyHeight: number
  ghostyX: number
  arcadeFont: string
  scoreFontSize: number
  uiFontSize: number
  titleFontSize: number
}

export type StateChangeListener = (newState: GameState, prevState: GameState) => void
export type ActionListener = (action: GameAction) => void
```

## HTML Shell

`index.html` provides:
- `<title>Flappy Kiro</title>`
- `<meta name="viewport">` for mobile scaling
- Google Fonts `<link>` for "Press Start 2P" with SRI integrity hash
- `<canvas id="game-canvas">` with accessible fallback text
- `<script type="module" src="/src/main.ts">` entry point

## Testable Properties
None — UNIT-01 is pure configuration and types with no runtime logic to test. All constants are validated by TypeScript's type system at compile time.
