/**
 * Game configuration constants.
 * All tunable values live here — single source of truth for game behaviour.
 * Casual/easy difficulty profile as specified in requirements (FR-08).
 */
export const GameConfig = {
  // ── Canvas ────────────────────────────────────────────────────────────────
  canvasWidth: 480,   // px — base game width
  canvasHeight: 640,  // px — base game height

  // ── Physics ───────────────────────────────────────────────────────────────
  /** Downward acceleration in px/s² */
  gravity: 1200,
  /** Upward velocity applied on flap, in px/s */
  flapImpulse: 380,
  /** Maximum downward speed in px/s (terminal velocity clamp) */
  terminalVelocity: 600,

  // ── Ghosty ────────────────────────────────────────────────────────────────
  /** Ghosty's fixed horizontal position (game scrolls the world, not Ghosty) */
  ghostyX: 80,
  ghostyWidth: 48,
  ghostyHeight: 48,
  /** Vertical starting position (px from top) */
  ghostyStartY: 280,

  // ── Walls ─────────────────────────────────────────────────────────────────
  /** Horizontal thickness of each wall rectangle in px */
  wallWidth: 60,
  /** Fixed gap height between upper and lower wall — casual/easy (FR-08) */
  wallGapHeight: 180,
  /** Wall scroll speed in px/s — casual/easy */
  wallScrollSpeed: 160,
  /** Seconds between new wall pair spawns */
  wallSpawnInterval: 1.6,
  /** Minimum gap top Y (px from top of canvas) — keeps gap fully visible */
  wallMinGapY: 60,
  /** Maximum gap top Y (px from top of canvas) — keeps gap fully visible */
  wallMaxGapY: 400,

  // ── Background ────────────────────────────────────────────────────────────
  /** Parallax background scroll speed in px/s */
  parallaxSpeed: 40,
  /** Number of background dots rendered in the parallax layer */
  parallaxDotCount: 60,

  // ── Score ─────────────────────────────────────────────────────────────────
  /** localStorage key for persisting the all-time high score */
  scoreStorageKey: 'flappyKiro_highScore',

  // ── Visual / Font ─────────────────────────────────────────────────────────
  /** Arcade font family (loaded via Google Fonts in index.html) */
  arcadeFont: '"Press Start 2P", monospace',
  scoreFontSize: 14,   // px
  uiFontSize: 16,      // px
  titleFontSize: 28,   // px

  // ── Colours (Pac-Man arcade palette) ─────────────────────────────────────
  colourBackground: '#000000',
  colourText: '#FFFFFF',
  colourScore: '#FFE000',      // bright yellow
  colourWallFill: '#1a0d2e',   // dark purple/navy (ghost-house barrier)
  colourWallAccent: '#9b59ff', // neon purple accent border
  colourParallaxDot: '#3a2060', // dim purple dots for scrolling background

  // ── Ghosty visual offset ──────────────────────────────────────────────────
  /** Pixel inset on each side for collision hitbox (tighter than sprite) */
  ghostyHitboxInset: 6,
} as const

/** Derived type for use in TypeScript generics */
export type GameConfigType = typeof GameConfig
