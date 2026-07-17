/**
 * ScoreManager — manages session score and persistent high score.
 *
 * High score is persisted via localStorage. All storage operations
 * are wrapped in try/catch for graceful degradation (RESILIENCY-10 / US-15).
 */
export class ScoreManager {
  private currentScore: number = 0
  private highScore: number = 0
  private readonly storageKey: string

  constructor(storageKey: string = 'flappyKiro_highScore') {
    this.storageKey = storageKey
    this.highScore = this.readHighScore()
  }

  getCurrentScore(): number {
    return this.currentScore
  }

  getHighScore(): number {
    return this.highScore
  }

  /**
   * Increment score by 1. Updates high score if new record.
   */
  increment(): void {
    this.currentScore++
    if (this.currentScore > this.highScore) {
      this.highScore = this.currentScore
      this.persistHighScore(this.highScore)
    }
  }

  /** Reset session score to 0 (does not reset high score). */
  resetSession(): void {
    this.currentScore = 0
  }

  /**
   * Read high score from localStorage.
   * Returns 0 on any error (graceful degradation).
   */
  private readHighScore(): number {
    try {
      const stored = localStorage.getItem(this.storageKey)
      if (stored === null) return 0
      const parsed = parseInt(stored, 10)
      return isNaN(parsed) ? 0 : Math.max(0, parsed)
    } catch {
      // SecurityError, QuotaExceededError, etc. — degrade silently
      return 0
    }
  }

  /**
   * Persist high score to localStorage.
   * Catches and discards any storage errors.
   */
  private persistHighScore(score: number): void {
    try {
      localStorage.setItem(this.storageKey, String(score))
    } catch {
      // SecurityError, QuotaExceededError — degrade silently
    }
  }
}
