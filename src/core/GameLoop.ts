import type { GameStateManager } from './GameStateManager'
import type { PhysicsEngine } from '../physics/PhysicsEngine'
import type { WallManager } from '../entities/WallManager'
import type { CollisionDetector } from '../physics/CollisionDetector'
import type { Renderer } from '../rendering/Renderer'
import type { AudioManager } from '../audio/AudioManager'
import type { ScoreManager } from '../score/ScoreManager'

/** Maximum delta time in seconds — caps physics step to prevent spiral-of-death (BR-07) */
const MAX_DELTA = 0.05

export interface GameLoopComponents {
  stateManager: GameStateManager
  physicsEngine: PhysicsEngine
  wallManager: WallManager
  collisionDetector: CollisionDetector
  renderer: Renderer
  audioManager: AudioManager
  scoreManager: ScoreManager
}

/**
 * GameLoop — owns the requestAnimationFrame loop and per-frame orchestration.
 *
 * Frame sequence (PLAYING state):
 *   1. PhysicsEngine.update(dt)
 *   2. WallManager.update(dt)
 *   3. CollisionDetector tests
 *   4. Score increment if wall passed
 *   5. Collision handling → state transition + audio
 *   6. Renderer.render(...)
 *
 * In SPLASH / GAME_OVER states: only render is called (BR-09).
 */
export class GameLoop {
  private readonly c: GameLoopComponents
  private frameId: number = 0
  private lastTimestamp: number = 0
  private running: boolean = false
  private parallaxOffset: number = 0

  constructor(components: GameLoopComponents) {
    this.c = components
  }

  /** Start the animation loop. Safe to call once — no-op if already running. */
  start(): void {
    if (this.running) return
    this.running = true
    this.frameId = requestAnimationFrame(this.tick.bind(this))
  }

  /** Stop the animation loop. */
  stop(): void {
    this.running = false
    cancelAnimationFrame(this.frameId)
  }

  private tick(timestamp: DOMHighResTimeStamp): void {
    if (!this.running) return

    // Compute capped delta time (BR-07)
    const rawDelta = this.lastTimestamp === 0 ? 0 : (timestamp - this.lastTimestamp) / 1000
    const deltaTime = Math.min(rawDelta, MAX_DELTA)
    this.lastTimestamp = timestamp

    try {
      const state = this.c.stateManager.getState()

      if (state === 'PLAYING') {
        this.update(deltaTime)
      }

      // Always render regardless of state
      this.c.renderer.render(
        state,
        this.c.physicsEngine.getGhostyState(),
        this.c.wallManager.getActivePairs(),
        this.c.scoreManager.getCurrentScore(),
        this.c.scoreManager.getHighScore(),
        this.parallaxOffset,
      )
    } catch (err) {
      // Fail-safe: log but do not cancel the loop (RESILIENCY-10 / SECURITY-15)
      console.error('[GameLoop] Frame error:', err)
    }

    this.frameId = requestAnimationFrame(this.tick.bind(this))
  }

  private update(deltaTime: number): void {
    // 1. Advance Ghosty physics
    this.c.physicsEngine.update(deltaTime)

    // 2. Advance wall positions
    this.c.wallManager.update(deltaTime)

    // 3. Advance parallax offset
    this.parallaxOffset = (this.parallaxOffset + deltaTime * 40) % 1000

    // 4. Collision tests
    const ghosty = this.c.physicsEngine.getGhostyState()
    const walls = this.c.wallManager.getActivePairs()
    const canvasHeight = this.c.physicsEngine.getCanvasHeight()

    const wallResult = this.c.collisionDetector.testWalls(ghosty, walls)
    const boundaryHit = this.c.collisionDetector.testBoundaries(ghosty, canvasHeight)

    // 5. Score increment when Ghosty clears a wall pair
    if (wallResult.passedId !== null) {
      this.c.scoreManager.increment()
      this.c.wallManager.markScored(wallResult.passedId)
    }

    // 6. End session on collision
    if (wallResult.hit || boundaryHit) {
      this.c.stateManager.endSession()
    }
  }
}
