/**
 * Shared TypeScript types and interfaces for Flappy Kiro.
 * All game modules import from here — no cross-module type imports.
 */

// ── Game State Machine ────────────────────────────────────────────────────────

/** The three possible game states */
export type GameState = 'SPLASH' | 'PLAYING' | 'GAME_OVER'

/** Player input actions dispatched by InputHandler */
export type GameAction = 'FLAP' | 'CONFIRM'

/** Callback invoked when game state changes */
export type StateChangeListener = (newState: GameState, prevState: GameState) => void

/** Callback invoked when a player action is dispatched */
export type ActionListener = (action: GameAction) => void

// ── Geometry ──────────────────────────────────────────────────────────────────

/** Axis-aligned bounding box used for collision detection */
export interface Rect {
  x: number
  y: number
  width: number
  height: number
}

// ── Entities ──────────────────────────────────────────────────────────────────

/** Ghosty's current physics state */
export interface GhostyState {
  /** Horizontal position (fixed during gameplay) */
  x: number
  /** Vertical position (px from top of canvas) */
  y: number
  /** Vertical velocity (px/s); positive = downward */
  velocityY: number
  width: number
  height: number
}

/** A pair of walls (upper + lower) with a gap between them */
export interface WallPair {
  /** Unique identifier for this wall pair */
  id: number
  /** Left edge x position of both walls (px from left) */
  x: number
  /** Top of the gap (px from top of canvas) */
  gapY: number
  /** Fixed height of the gap in px */
  gapHeight: number
  /** Width of each wall rectangle in px */
  width: number
  /** True once Ghosty has passed through this pair — prevents double scoring */
  scored: boolean
}

// ── Configuration ─────────────────────────────────────────────────────────────

/** Configuration for PhysicsEngine */
export interface PhysicsConfig {
  gravity: number
  flapImpulse: number
  terminalVelocity: number
  canvasHeight: number
  ghostyX: number
  ghostyWidth: number
  ghostyHeight: number
  ghostyStartY: number
  ghostyHitboxInset: number
}

/** Configuration for WallManager */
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

/** Configuration for Renderer */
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
  colourBackground: string
  colourText: string
  colourScore: string
  colourWallFill: string
  colourWallAccent: string
  colourParallaxDot: string
  parallaxDotCount: number
}
