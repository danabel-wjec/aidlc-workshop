import type { WallConfig, WallPair } from '../types/index'

/**
 * WallManager — manages the pool of active wall pairs.
 * Spawns pairs at timed intervals with bounded random gap positions,
 * scrolls them leftward, and recycles off-screen pairs.
 */
export class WallManager {
  private readonly config: WallConfig
  private activePairs: WallPair[] = []
  private spawnTimer: number = 0
  private nextId: number = 0

  constructor(config: WallConfig) {
    this.config = config
  }

  getActivePairs(): ReadonlyArray<WallPair> {
    return this.activePairs
  }

  /**
   * Advance wall positions, spawn new pairs, recycle off-screen pairs.
   */
  update(deltaTime: number): void {
    if (deltaTime <= 0 || !isFinite(deltaTime)) return

    const { scrollSpeed, wallWidth, spawnInterval, canvasWidth } = this.config

    // Scroll all walls left
    for (const wall of this.activePairs) {
      wall.x -= scrollSpeed * deltaTime
    }

    // Recycle walls that have scrolled off the left edge (BR-21)
    this.activePairs = this.activePairs.filter(w => w.x + wallWidth >= 0)

    // Spawn timer
    this.spawnTimer += deltaTime
    if (this.spawnTimer >= spawnInterval) {
      this.spawnTimer = 0
      this.activePairs.push(this.createWallPair(canvasWidth))
    }
  }

  /**
   * Mark a wall pair as scored — idempotent (BR-23).
   */
  markScored(wallId: number): void {
    const wall = this.activePairs.find(w => w.id === wallId)
    if (wall) wall.scored = true
  }

  /** Clear all active pairs and reset spawn timer. */
  reset(): void {
    this.activePairs = []
    this.spawnTimer = 0
  }

  private createWallPair(spawnX: number): WallPair {
    const { minGapY, maxGapY, gapHeight, wallWidth } = this.config

    // Bounded gap generation (BR-19, BR-20)
    const gapY = Math.floor(Math.random() * (maxGapY - minGapY + 1) + minGapY)

    return {
      id: this.nextId++,
      x: spawnX,
      gapY,
      gapHeight,
      width: wallWidth,
      scored: false,
    }
  }
}
