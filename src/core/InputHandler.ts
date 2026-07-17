import type { GameAction, ActionListener } from '../types/index'

/**
 * InputHandler — translates raw DOM events into game actions.
 *
 * Dispatches:
 *   FLAP   — Spacebar keydown or pointerdown on canvas
 *   CONFIRM — same inputs (routing to correct handler is done by caller based on state)
 *
 * Note: InputHandler does not know about game state (BR-16).
 * The action dispatch wiring in main.ts decides what to do with each action.
 */
export class InputHandler {
  private listeners: ActionListener[] = []
  private readonly canvas: HTMLCanvasElement
  private bound = false

  // Bound references kept for removeEventListener
  private readonly onKeyDown: (e: KeyboardEvent) => void
  private readonly onPointerDown: (e: PointerEvent) => void

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    this.onKeyDown = this.handleKeyDown.bind(this)
    this.onPointerDown = this.handlePointerDown.bind(this)
  }

  /** Attach DOM event listeners. Safe to call multiple times — no-op if already attached. */
  attach(): void {
    if (this.bound) return
    window.addEventListener('keydown', this.onKeyDown)
    this.canvas.addEventListener('pointerdown', this.onPointerDown)
    this.bound = true
  }

  /** Remove DOM event listeners. */
  detach(): void {
    if (!this.bound) return
    window.removeEventListener('keydown', this.onKeyDown)
    this.canvas.removeEventListener('pointerdown', this.onPointerDown)
    this.bound = false
  }

  /**
   * Register an action listener.
   * Returns an unsubscribe function.
   */
  onAction(listener: ActionListener): () => void {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener)
    }
  }

  private handleKeyDown(e: KeyboardEvent): void {
    if (e.code === 'Space') {
      e.preventDefault() // Prevent page scroll (BR-15)
      this.dispatch('FLAP')
    }
  }

  private handlePointerDown(_e: PointerEvent): void {
    this.dispatch('FLAP')
  }

  private dispatch(action: GameAction): void {
    this.listeners.forEach(fn => {
      try {
        fn(action)
      } catch (err) {
        console.error('[InputHandler] Action listener error:', err)
      }
    })
  }
}
