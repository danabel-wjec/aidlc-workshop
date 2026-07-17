/**
 * AudioManager — manages game sound playback with graceful degradation.
 *
 * All operations are wrapped in try/catch so audio failures never
 * crash the game (RESILIENCY-10 / US-15).
 */
export class AudioManager {
  private flapAudio: HTMLAudioElement | null = null
  private gameOverAudio: HTMLAudioElement | null = null

  constructor(
    private readonly flapPath: string,
    private readonly gameOverPath: string,
  ) {}

  /**
   * Preload both audio files. Resolves regardless of success/failure.
   */
  async load(): Promise<void> {
    this.flapAudio = this.createAudio(this.flapPath)
    this.gameOverAudio = this.createAudio(this.gameOverPath)
  }

  /** Play flap sound. Catches and discards any errors. */
  playFlap(): void {
    this.play(this.flapAudio)
  }

  /** Play game over sound. Catches and discards any errors. */
  playGameOver(): void {
    this.play(this.gameOverAudio)
  }

  private play(audio: HTMLAudioElement | null): void {
    if (!audio) return
    try {
      // Reset to start for rapid replays
      audio.currentTime = 0
      const playPromise = audio.play()
      // Handle browsers that return a promise (modern browsers)
      if (playPromise) {
        playPromise.catch(() => {
          // Silently discard play errors (autoplay policy, etc.)
        })
      }
    } catch {
      // Silently discard any synchronous errors
    }
  }

  private createAudio(path: string): HTMLAudioElement | null {
    try {
      const audio = new Audio(path)
      audio.preload = 'auto'
      return audio
    } catch {
      // Audio creation failed — degrade silently
      return null
    }
  }
}
