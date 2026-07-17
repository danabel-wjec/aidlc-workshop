import type { PhysicsConfig, GhostyState, Rect } from '../types/index'

/**
 * PhysicsEngine — computes Ghosty's vertical position and velocity each frame.
 * Uses discrete Euler integration with delta time.
 */
export class PhysicsEngine {
  private readonly config: PhysicsConfig
  private ghosty: GhostyState

  constructor(config: PhysicsConfig) {
    this.config = config
    this.ghosty = this.initialState()
  }

  getGhostyState(): Readonly<GhostyState> {
    return this.ghosty
  }

  getCanvasHeight(): number {
    return this.config.canvasHeight
  }

  /**
   * Apply upward flap impulse — sets velocityY to -flapImpulse regardless of
   * current velocity (BR-18).
   */
  applyFlap(): void {
    this.ghosty = { ...this.ghosty, velocityY: -this.config.flapImpulse }
  }

  /**
   * Advance physics by deltaTime seconds.
   * Guards against zero/negative/non-finite delta (Resiliency).
   */
  update(deltaTime: number): void {
    if (deltaTime <= 0 || !isFinite(deltaTime)) return

    const { gravity, terminalVelocity } = this.config

    // Apply gravity and clamp to terminal velocity (BR-17)
    const newVelocity = Math.min(
      this.ghosty.velocityY + gravity * deltaTime,
      terminalVelocity,
    )

    const newY = this.ghosty.y + newVelocity * deltaTime

    this.ghosty = { ...this.ghosty, velocityY: newVelocity, y: newY }
  }

  /** Reset Ghosty to starting position and zero velocity. */
  reset(): void {
    this.ghosty = this.initialState()
  }

  /**
   * Returns the inset hitbox for collision detection (BR-25).
   * Slightly smaller than the sprite for forgiving gameplay.
   */
  getHitbox(): Rect {
    const i = this.config.ghostyHitboxInset
    return {
      x: this.ghosty.x + i,
      y: this.ghosty.y + i,
      width: this.ghosty.width - i * 2,
      height: this.ghosty.height - i * 2,
    }
  }

  private initialState(): GhostyState {
    return {
      x: this.config.ghostyX,
      y: this.config.ghostyStartY,
      velocityY: 0,
      width: this.config.ghostyWidth,
      height: this.config.ghostyHeight,
    }
  }
}
