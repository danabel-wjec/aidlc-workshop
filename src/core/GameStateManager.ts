import type { GameState, StateChangeListener } from '../types/index'

/**
 * GameStateManager — owns the game state machine.
 *
 * Valid transitions:
 *   SPLASH → PLAYING
 *   PLAYING → GAME_OVER
 *   GAME_OVER → PLAYING
 *
 * Invalid transition requests are silently ignored (BR-13).
 */
export class GameStateManager {
  private currentState: GameState = 'SPLASH'
  private listeners: StateChangeListener[] = []

  /** Lookup table of valid transitions from each state */
  private static readonly VALID_TRANSITIONS: Readonly<Record<GameState, GameState | null>> = {
    SPLASH: 'PLAYING',
    PLAYING: 'GAME_OVER',
    GAME_OVER: 'PLAYING',
  }

  getState(): GameState {
    return this.currentState
  }

  /**
   * Attempt a transition to the given state.
   * Silently ignored if the transition is not valid from the current state (BR-13).
   */
  transitionTo(next: GameState): void {
    if (GameStateManager.VALID_TRANSITIONS[this.currentState] !== next) return
    const prev = this.currentState
    this.currentState = next
    // Notify all listeners (BR-14)
    this.listeners.forEach(fn => {
      try {
        fn(next, prev)
      } catch (err) {
        console.error('[GameStateManager] Listener error:', err)
      }
    })
  }

  /**
   * Register a state-change listener.
   * Returns an unsubscribe function — call it to remove the listener.
   */
  onStateChange(listener: StateChangeListener): () => void {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener)
    }
  }

  // ── Convenience helpers ────────────────────────────────────────────────────

  /** SPLASH → PLAYING */
  startSession(): void {
    this.transitionTo('PLAYING')
  }

  /** PLAYING → GAME_OVER */
  endSession(): void {
    this.transitionTo('GAME_OVER')
  }

  /** GAME_OVER → PLAYING */
  restartSession(): void {
    this.transitionTo('PLAYING')
  }
}
