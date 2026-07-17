import type { Rect, WallPair } from '../types/index'

export interface WallCollisionResult {
  /** True if Ghosty's hitbox overlaps any wall rectangle */
  hit: boolean
  /** ID of the first unscored wall pair that Ghosty has fully passed, or null */
  passedId: number | null
}

/**
 * CollisionDetector — pure stateless AABB collision tests.
 * Does not mutate any state (BR-22).
 */
export class CollisionDetector {

  /**
   * Test Ghosty's hitbox against all active wall pairs.
   * Returns hit=true on overlap, passedId when Ghosty clears an unscored pair.
   */
  testWalls(ghostyHitbox: Rect, walls: ReadonlyArray<WallPair>): WallCollisionResult {
    let hit = false
    let passedId: number | null = null

    for (const wall of walls) {
      const upperWall: Rect = {
        x: wall.x,
        y: 0,
        width: wall.width,
        height: wall.gapY,
      }
      const lowerWall: Rect = {
        x: wall.x,
        y: wall.gapY + wall.gapHeight,
        width: wall.width,
        height: Number.MAX_SAFE_INTEGER, // extends to bottom
      }

      if (this.overlaps(ghostyHitbox, upperWall) || this.overlaps(ghostyHitbox, lowerWall)) {
        hit = true
        break
      }

      // Passed-wall detection: Ghosty's left edge has cleared the wall's right edge (BR-24)
      if (!wall.scored && ghostyHitbox.x > wall.x + wall.width) {
        passedId = wall.id
      }
    }

    return { hit, passedId }
  }

  /**
   * Test Ghosty's hitbox against canvas boundaries.
   * Returns true if Ghosty touches the ground or ceiling.
   */
  testBoundaries(ghostyHitbox: Rect, canvasHeight: number): boolean {
    return (
      ghostyHitbox.y + ghostyHitbox.height >= canvasHeight || // ground
      ghostyHitbox.y <= 0                                      // ceiling
    )
  }

  /**
   * AABB overlap test — symmetric (commutativity PBT property).
   */
  private overlaps(a: Rect, b: Rect): boolean {
    return (
      a.x < b.x + b.width &&
      a.x + a.width > b.x &&
      a.y < b.y + b.height &&
      a.y + a.height > b.y
    )
  }
}
