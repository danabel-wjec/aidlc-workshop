import type { GameState, GhostyState, WallPair, RenderConfig } from '../types/index'

interface ParallaxDot {
  x: number
  y: number
  radius: number
}

/**
 * Renderer — all Canvas 2D drawing.
 * Reads state from other components. Never mutates game state.
 *
 * Pac-Man arcade colour palette:
 *   Background: black
 *   Text: white / yellow
 *   Walls: dark purple fill + neon purple accent border
 *   Parallax: dim purple dots
 */
export class Renderer {
  private readonly ctx: CanvasRenderingContext2D
  private readonly config: RenderConfig
  private ghostySprite: HTMLImageElement | null = null
  private spriteLoaded = false
  private parallaxDots: ParallaxDot[] = []

  constructor(canvas: HTMLCanvasElement, config: RenderConfig) {
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Canvas 2D context unavailable')
    this.ctx = ctx
    this.config = config
    this.initParallaxDots()
  }

  /** Preload the Ghosty sprite image. Resolves regardless of success/failure. */
  async loadAssets(spritePath: string): Promise<void> {
    return new Promise<void>((resolve) => {
      const img = new Image()
      img.onload = () => {
        this.ghostySprite = img
        this.spriteLoaded = true
        resolve()
      }
      img.onerror = () => {
        // Graceful degradation — fallback to circle (RESILIENCY-10)
        this.spriteLoaded = false
        resolve()
      }
      img.src = spritePath
    })
  }

  /** Main render method — called every frame by GameLoop. */
  render(
    state: GameState,
    ghosty: Readonly<GhostyState>,
    walls: ReadonlyArray<WallPair>,
    score: number,
    highScore: number,
    parallaxOffset: number,
  ): void {
    this.clear()
    this.drawBackground(parallaxOffset)

    switch (state) {
      case 'SPLASH':
        this.drawSplashScreen()
        break
      case 'PLAYING':
        this.drawWalls(walls)
        this.drawGhosty(ghosty)
        this.drawScore(score)
        break
      case 'GAME_OVER':
        this.drawWalls(walls)
        this.drawGhosty(ghosty)
        this.drawGameOverScreen(score, highScore)
        break
    }
  }

  // ── Private drawing methods ─────────────────────────────────────────────────

  private clear(): void {
    const { canvasWidth, canvasHeight, colourBackground } = this.config
    this.ctx.fillStyle = colourBackground
    this.ctx.fillRect(0, 0, canvasWidth, canvasHeight)
  }

  private drawBackground(parallaxOffset: number): void {
    const { canvasWidth, colourParallaxDot } = this.config
    this.ctx.fillStyle = colourParallaxDot

    for (const dot of this.parallaxDots) {
      const x = ((dot.x - parallaxOffset) % canvasWidth + canvasWidth) % canvasWidth
      this.ctx.beginPath()
      this.ctx.arc(x, dot.y, dot.radius, 0, Math.PI * 2)
      this.ctx.fill()
    }
  }

  private drawWalls(walls: ReadonlyArray<WallPair>): void {
    const { canvasHeight, colourWallFill, colourWallAccent } = this.config

    for (const wall of walls) {
      // Upper wall
      this.ctx.fillStyle = colourWallFill
      this.ctx.fillRect(wall.x, 0, wall.width, wall.gapY)
      this.ctx.strokeStyle = colourWallAccent
      this.ctx.lineWidth = 3
      this.ctx.strokeRect(wall.x, 0, wall.width, wall.gapY)

      // Lower wall
      const lowerY = wall.gapY + wall.gapHeight
      this.ctx.fillStyle = colourWallFill
      this.ctx.fillRect(wall.x, lowerY, wall.width, canvasHeight - lowerY)
      this.ctx.strokeStyle = colourWallAccent
      this.ctx.lineWidth = 3
      this.ctx.strokeRect(wall.x, lowerY, wall.width, canvasHeight - lowerY)
    }
  }

  private drawGhosty(ghosty: Readonly<GhostyState>): void {
    if (this.spriteLoaded && this.ghostySprite) {
      this.ctx.drawImage(this.ghostySprite, ghosty.x, ghosty.y, ghosty.width, ghosty.height)
    } else {
      // Fallback: white circle (graceful degradation)
      this.ctx.fillStyle = '#FFFFFF'
      this.ctx.beginPath()
      this.ctx.arc(
        ghosty.x + ghosty.width / 2,
        ghosty.y + ghosty.height / 2,
        ghosty.width / 2,
        0,
        Math.PI * 2,
      )
      this.ctx.fill()
    }
  }

  private drawScore(score: number): void {
    const { canvasWidth, canvasHeight, arcadeFont, scoreFontSize, colourScore } = this.config
    this.ctx.font = `${scoreFontSize}px ${arcadeFont}`
    this.ctx.fillStyle = colourScore
    this.ctx.textAlign = 'right'
    this.ctx.textBaseline = 'bottom'
    this.ctx.fillText(String(score), canvasWidth - 16, canvasHeight - 16)
  }

  private drawSplashScreen(): void {
    const { canvasWidth, canvasHeight, arcadeFont, titleFontSize, uiFontSize, colourText, colourScore } = this.config

    // Title
    this.ctx.font = `${titleFontSize}px ${arcadeFont}`
    this.ctx.fillStyle = colourScore
    this.ctx.textAlign = 'center'
    this.ctx.textBaseline = 'middle'
    this.ctx.fillText('FLAPPY', canvasWidth / 2, canvasHeight / 3 - 20)
    this.ctx.fillText('KIRO', canvasWidth / 2, canvasHeight / 3 + 30)

    // Instruction
    this.ctx.font = `${uiFontSize}px ${arcadeFont}`
    this.ctx.fillStyle = colourText
    this.ctx.fillText('Press SPACE', canvasWidth / 2, canvasHeight / 2 + 40)
    this.ctx.fillText('or Tap to Start', canvasWidth / 2, canvasHeight / 2 + 70)
  }

  private drawGameOverScreen(score: number, highScore: number): void {
    const { canvasWidth, canvasHeight, arcadeFont, titleFontSize, uiFontSize, colourText, colourScore } = this.config

    // Semi-transparent overlay for readability
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)'
    this.ctx.fillRect(0, 0, canvasWidth, canvasHeight)

    // "GAME OVER"
    this.ctx.font = `${titleFontSize}px ${arcadeFont}`
    this.ctx.fillStyle = colourScore
    this.ctx.textAlign = 'center'
    this.ctx.textBaseline = 'middle'
    this.ctx.fillText('GAME OVER', canvasWidth / 2, canvasHeight / 3)

    // Score
    this.ctx.font = `${uiFontSize}px ${arcadeFont}`
    this.ctx.fillStyle = colourText
    this.ctx.fillText(`Score: ${score}`, canvasWidth / 2, canvasHeight / 2)
    this.ctx.fillText(`Best: ${highScore}`, canvasWidth / 2, canvasHeight / 2 + 40)

    // Restart instruction
    this.ctx.font = `${uiFontSize - 4}px ${arcadeFont}`
    this.ctx.fillStyle = colourText
    this.ctx.fillText('SPACE / Tap', canvasWidth / 2, canvasHeight / 2 + 100)
    this.ctx.fillText('to Restart', canvasWidth / 2, canvasHeight / 2 + 130)
  }

  private initParallaxDots(): void {
    const { canvasWidth, canvasHeight, parallaxDotCount } = this.config
    this.parallaxDots = []
    for (let i = 0; i < parallaxDotCount; i++) {
      this.parallaxDots.push({
        x: Math.random() * canvasWidth,
        y: Math.random() * canvasHeight,
        radius: 1 + Math.random() * 2,
      })
    }
  }
}
