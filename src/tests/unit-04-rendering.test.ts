/**
 * UNIT-04: Rendering Tests
 *
 * jsdom does not implement Canvas 2D context natively.
 * These tests mock getContext('2d') to verify Renderer instantiation
 * and render calls complete without errors.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { Renderer } from '../rendering/Renderer'
import { GameConfig } from '../config/game.config'
import type { RenderConfig, GhostyState, WallPair } from '../types/index'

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

const mockGhosty: GhostyState = {
  x: GameConfig.ghostyX,
  y: GameConfig.ghostyStartY,
  velocityY: 0,
  width: GameConfig.ghostyWidth,
  height: GameConfig.ghostyHeight,
}

const mockWalls: WallPair[] = [
  { id: 0, x: 300, gapY: 200, gapHeight: GameConfig.wallGapHeight, width: GameConfig.wallWidth, scored: false },
]

/** Creates a mock CanvasRenderingContext2D with no-op methods */
function createMockContext(): CanvasRenderingContext2D {
  return {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 0,
    font: '',
    textAlign: 'start',
    textBaseline: 'alphabetic',
    fillRect: vi.fn(),
    strokeRect: vi.fn(),
    fillText: vi.fn(),
    beginPath: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    drawImage: vi.fn(),
    clearRect: vi.fn(),
  } as unknown as CanvasRenderingContext2D
}

function createMockCanvas(): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  const mockCtx = createMockContext()
  canvas.getContext = vi.fn().mockReturnValue(mockCtx)
  canvas.width = GameConfig.canvasWidth
  canvas.height = GameConfig.canvasHeight
  return canvas
}

describe('Renderer', () => {
  let renderer: Renderer
  let canvas: HTMLCanvasElement

  beforeEach(() => {
    canvas = createMockCanvas()
    renderer = new Renderer(canvas, renderConfig)
  })

  it('instantiates without throwing', () => {
    expect(renderer).toBeDefined()
  })

  it('render SPLASH state without errors', () => {
    expect(() => renderer.render('SPLASH', mockGhosty, [], 0, 0, 0)).not.toThrow()
  })

  it('render PLAYING state without errors', () => {
    expect(() => renderer.render('PLAYING', mockGhosty, mockWalls, 5, 10, 50)).not.toThrow()
  })

  it('render GAME_OVER state without errors', () => {
    expect(() => renderer.render('GAME_OVER', mockGhosty, mockWalls, 3, 7, 25)).not.toThrow()
  })

  it('renders with fallback when sprite not loaded (graceful degradation)', () => {
    expect(() => renderer.render('PLAYING', mockGhosty, mockWalls, 1, 1, 0)).not.toThrow()
  })

  it('throws when canvas has no 2D context', () => {
    const badCanvas = document.createElement('canvas')
    badCanvas.getContext = vi.fn().mockReturnValue(null)
    expect(() => new Renderer(badCanvas, renderConfig)).toThrow('Canvas 2D context unavailable')
  })
})
