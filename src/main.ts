/**
 * Flappy Kiro — Application Entry Point (GameBootstrapper)
 *
 * Instantiates all components, wires them together, and starts the game loop.
 */

import { GameConfig } from './config/game.config'
import { GameLoop } from './core/GameLoop'
import { GameStateManager } from './core/GameStateManager'
import { InputHandler } from './core/InputHandler'
import { PhysicsEngine } from './physics/PhysicsEngine'
import { CollisionDetector } from './physics/CollisionDetector'
import { WallManager } from './entities/WallManager'
import { Renderer } from './rendering/Renderer'
import { AudioManager } from './audio/AudioManager'
import { ScoreManager } from './score/ScoreManager'
import type { PhysicsConfig, WallConfig, RenderConfig } from './types/index'

document.addEventListener('DOMContentLoaded', async () => {
  // ── Canvas ──────────────────────────────────────────────────────────────────
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null
  if (!canvas) {
    console.error('Flappy Kiro: <canvas id="game-canvas"> not found in DOM')
    return
  }

  // ── Configuration ───────────────────────────────────────────────────────────
  const physicsConfig: PhysicsConfig = {
    gravity: GameConfig.gravity,
    flapImpulse: GameConfig.flapImpulse,
    terminalVelocity: GameConfig.terminalVelocity,
    canvasHeight: GameConfig.canvasHeight,
    ghostyX: GameConfig.ghostyX,
    ghostyWidth: GameConfig.ghostyWidth,
    ghostyHeight: GameConfig.ghostyHeight,
    ghostyStartY: GameConfig.ghostyStartY,
    ghostyHitboxInset: GameConfig.ghostyHitboxInset,
  }

  const wallConfig: WallConfig = {
    canvasWidth: GameConfig.canvasWidth,
    canvasHeight: GameConfig.canvasHeight,
    wallWidth: GameConfig.wallWidth,
    gapHeight: GameConfig.wallGapHeight,
    spawnInterval: GameConfig.wallSpawnInterval,
    scrollSpeed: GameConfig.wallScrollSpeed,
    minGapY: GameConfig.wallMinGapY,
    maxGapY: GameConfig.wallMaxGapY,
  }

  const renderConfig: RenderConfig = {
    canvasWidth: GameConfig.canvasWidth,
    canvasHeight: GameConfig.canvasHeight,
    wallWidth: GameConfig.wallWidth,
    ghostyWidth: GameConfig.ghostyWidth,
    ghostyHeight: GameConfig.ghostyHeight,
    ghostyX: GameConfig.ghostyX,
    arcadeFont: GameConfig.arcadeFont,
    scoreFontSize: GameConfig.scoreFontSize,
    uiFontSize: GameConfig.uiFontSize,
    titleFontSize: GameConfig.titleFontSize,
    colourBackground: GameConfig.colourBackground,
    colourText: GameConfig.colourText,
    colourScore: GameConfig.colourScore,
    colourWallFill: GameConfig.colourWallFill,
    colourWallAccent: GameConfig.colourWallAccent,
    colourParallaxDot: GameConfig.colourParallaxDot,
    parallaxDotCount: GameConfig.parallaxDotCount,
  }

  // ── Component Instantiation ─────────────────────────────────────────────────
  const scoreManager = new ScoreManager(GameConfig.scoreStorageKey)
  const audioManager = new AudioManager('assets/jump.wav', 'assets/game_over.wav')
  const physicsEngine = new PhysicsEngine(physicsConfig)
  const wallManager = new WallManager(wallConfig)
  const collisionDetector = new CollisionDetector()
  const stateManager = new GameStateManager()
  const inputHandler = new InputHandler(canvas)
  const renderer = new Renderer(canvas, renderConfig)

  // ── Asset Loading (parallel, non-blocking) ──────────────────────────────────
  await Promise.all([
    audioManager.load(),
    renderer.loadAssets('assets/ghosty.png'),
  ])

  // ── Action Dispatch Wiring ──────────────────────────────────────────────────
  inputHandler.onAction((action) => {
    const state = stateManager.getState()

    if (action === 'FLAP') {
      if (state === 'PLAYING') {
        physicsEngine.applyFlap()
        audioManager.playFlap()
      } else if (state === 'SPLASH') {
        stateManager.startSession()
      } else if (state === 'GAME_OVER') {
        stateManager.restartSession()
      }
    }
  })

  // ── State-Change Wiring ─────────────────────────────────────────────────────
  stateManager.onStateChange((newState) => {
    if (newState === 'PLAYING') {
      physicsEngine.reset()
      wallManager.reset()
      scoreManager.resetSession()
    } else if (newState === 'GAME_OVER') {
      audioManager.playGameOver()
    }
  })

  // ── Attach Input and Start Loop ─────────────────────────────────────────────
  inputHandler.attach()

  const gameLoop = new GameLoop({
    stateManager,
    physicsEngine,
    wallManager,
    collisionDetector,
    renderer,
    audioManager,
    scoreManager,
  })

  gameLoop.start()
})
