# Flappy Kiro — Component Method Signatures

**Note**: Detailed business logic and invariants are defined per-unit during Functional Design (CONSTRUCTION phase). This document captures interface contracts only.

---

## GameLoop

```typescript
class GameLoop {
  constructor(components: GameComponents)
  
  start(): void
  // Begins the requestAnimationFrame loop. Safe to call only once.

  stop(): void
  // Cancels the animation frame and halts the loop.

  private tick(timestamp: DOMHighResTimeStamp): void
  // Internal: computes deltaTime, calls update() then render(), schedules next frame.

  private update(deltaTime: number): void
  // Internal: dispatches update to PhysicsEngine, WallManager, CollisionDetector, GameStateManager.

  private render(): void
  // Internal: delegates all drawing to Renderer.
}
```

---

## GameStateManager

```typescript
type GameState = 'SPLASH' | 'PLAYING' | 'GAME_OVER'
type StateChangeListener = (newState: GameState, prevState: GameState) => void

class GameStateManager {
  constructor(scoreManager: ScoreManager)

  getState(): GameState
  // Returns the current game state.

  transitionTo(state: GameState): void
  // Validates and executes a state transition. Throws if transition is invalid.

  onStateChange(listener: StateChangeListener): () => void
  // Registers a state-change listener. Returns an unsubscribe function.

  startSession(): void
  // Convenience: transitions SPLASH → PLAYING, resets session score.

  endSession(): void
  // Convenience: transitions PLAYING → GAME_OVER, finalises score.

  restartSession(): void
  // Convenience: transitions GAME_OVER → PLAYING, resets session score.
}
```

---

## InputHandler

```typescript
type GameAction = 'FLAP' | 'CONFIRM'
type ActionListener = (action: GameAction) => void

class InputHandler {
  constructor(canvas: HTMLCanvasElement)

  attach(): void
  // Adds keydown and pointerdown DOM event listeners.

  detach(): void
  // Removes all DOM event listeners.

  onAction(listener: ActionListener): () => void
  // Registers an action listener. Returns an unsubscribe function.
}
```

---

## PhysicsEngine

```typescript
interface GhostyState {
  y: number          // vertical position (px from top)
  velocityY: number  // vertical velocity (px/s, positive = downward)
}

class PhysicsEngine {
  constructor(config: PhysicsConfig)
  // PhysicsConfig: { gravity, flapImpulse, terminalVelocity, canvasHeight }

  getGhostyState(): Readonly<GhostyState>
  // Returns current Ghosty physics state (read-only snapshot).

  applyFlap(): void
  // Sets Ghosty velocityY to -flapImpulse (upward).

  update(deltaTime: number): void
  // Applies gravity, clamps velocity, advances Ghosty Y position.

  reset(): void
  // Resets Ghosty to starting position and zero velocity.
}
```

---

## CollisionDetector

```typescript
interface Rect {
  x: number
  y: number
  width: number
  height: number
}

interface CollisionResult {
  hit: boolean
  passed: boolean  // true when Ghosty has just cleared a wall pair
}

class CollisionDetector {
  testWalls(ghosty: Rect, walls: WallPair[]): CollisionResult
  // Returns hit=true if ghosty overlaps any wall rect; passed=true if ghosty
  // has just crossed the right edge of a wall pair it hasn't scored yet.

  testBoundaries(ghosty: Rect, canvasHeight: number): boolean
  // Returns true if ghosty is outside the top or bottom canvas boundary.
}
```

---

## WallManager

```typescript
interface WallPair {
  id: number
  x: number          // left edge of both walls
  gapY: number       // top of the gap (px from top)
  gapHeight: number  // fixed gap size in px
  scored: boolean    // true once Ghosty has passed this pair
}

class WallManager {
  constructor(config: WallConfig)
  // WallConfig: { canvasWidth, canvasHeight, wallWidth, gapHeight, spawnInterval, scrollSpeed }

  getActivePairs(): ReadonlyArray<WallPair>
  // Returns current list of active wall pairs.

  update(deltaTime: number): void
  // Advances wall positions, spawns new pairs, recycles off-screen pairs.

  markScored(wallId: number): void
  // Marks a wall pair as scored to prevent double-counting.

  reset(): void
  // Clears all active wall pairs and resets spawn timer.
}
```

---

## Renderer

```typescript
class Renderer {
  constructor(canvas: HTMLCanvasElement, config: RenderConfig)
  // RenderConfig: { wallWidth, gapHeight, assetPaths }

  loadAssets(): Promise<void>
  // Loads the Ghosty sprite image. Resolves when ready (or on error — fails silently).

  render(
    state: GameState,
    ghostyState: GhostyState,
    walls: ReadonlyArray<WallPair>,
    score: number,
    highScore: number,
    parallaxOffset: number
  ): void
  // Clears canvas and redraws entire frame based on current game state.

  private drawBackground(parallaxOffset: number): void
  private drawWalls(walls: ReadonlyArray<WallPair>): void
  private drawGhosty(ghostyState: GhostyState): void
  private drawScore(score: number): void
  private drawSplashScreen(): void
  private drawGameOverScreen(score: number, highScore: number): void
}
```

---

## AudioManager

```typescript
class AudioManager {
  constructor(assetPaths: { flap: string; gameOver: string })

  load(): Promise<void>
  // Preloads both audio files. Resolves regardless of load success/failure.

  playFlap(): void
  // Plays jump.wav. Catches and discards any playback errors.

  playGameOver(): void
  // Plays game_over.wav. Catches and discards any playback errors.
}
```

---

## ScoreManager

```typescript
class ScoreManager {
  constructor(storageKey?: string)
  // Default storageKey: 'flappyKiro_highScore'

  getCurrentScore(): number
  // Returns the current session score.

  getHighScore(): number
  // Returns the all-time high score loaded from localStorage.

  increment(): void
  // Increments current score by 1. Updates high score if new record.

  resetSession(): void
  // Resets current score to 0 for a new game session.

  private readHighScore(): number
  // Reads from localStorage; returns 0 on any error.

  private persistHighScore(score: number): void
  // Writes to localStorage; catches and discards storage errors.
}
```
