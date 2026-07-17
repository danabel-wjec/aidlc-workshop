/**
 * UNIT-02: Game Engine Core Tests
 *
 * Covers:
 * - GameStateManager: valid transitions, invalid silent-fail, listener notification
 * - GameStateManager: PBT stateful sequences (PBT-06)
 * - InputHandler: action dispatch, listener registration/unsubscribe
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import * as fc from 'fast-check'
import { GameStateManager } from '../core/GameStateManager'
import { InputHandler } from '../core/InputHandler'
import type { GameState } from '../types/index'

// ── GameStateManager ──────────────────────────────────────────────────────────

describe('GameStateManager', () => {
  let gsm: GameStateManager

  beforeEach(() => {
    gsm = new GameStateManager()
  })

  describe('initial state', () => {
    it('starts in SPLASH state', () => {
      expect(gsm.getState()).toBe('SPLASH')
    })
  })

  describe('valid transitions', () => {
    it('SPLASH → PLAYING via transitionTo', () => {
      gsm.transitionTo('PLAYING')
      expect(gsm.getState()).toBe('PLAYING')
    })

    it('PLAYING → GAME_OVER via transitionTo', () => {
      gsm.transitionTo('PLAYING')
      gsm.transitionTo('GAME_OVER')
      expect(gsm.getState()).toBe('GAME_OVER')
    })

    it('GAME_OVER → PLAYING via transitionTo', () => {
      gsm.transitionTo('PLAYING')
      gsm.transitionTo('GAME_OVER')
      gsm.transitionTo('PLAYING')
      expect(gsm.getState()).toBe('PLAYING')
    })

    it('startSession() transitions SPLASH → PLAYING', () => {
      gsm.startSession()
      expect(gsm.getState()).toBe('PLAYING')
    })

    it('endSession() transitions PLAYING → GAME_OVER', () => {
      gsm.startSession()
      gsm.endSession()
      expect(gsm.getState()).toBe('GAME_OVER')
    })

    it('restartSession() transitions GAME_OVER → PLAYING', () => {
      gsm.startSession()
      gsm.endSession()
      gsm.restartSession()
      expect(gsm.getState()).toBe('PLAYING')
    })
  })

  describe('invalid transitions — silent fail (BR-13)', () => {
    it('SPLASH → GAME_OVER is ignored', () => {
      gsm.transitionTo('GAME_OVER')
      expect(gsm.getState()).toBe('SPLASH')
    })

    it('SPLASH → SPLASH is ignored', () => {
      gsm.transitionTo('SPLASH')
      expect(gsm.getState()).toBe('SPLASH')
    })

    it('PLAYING → SPLASH is ignored', () => {
      gsm.startSession()
      gsm.transitionTo('SPLASH')
      expect(gsm.getState()).toBe('PLAYING')
    })

    it('GAME_OVER → SPLASH is ignored', () => {
      gsm.startSession()
      gsm.endSession()
      gsm.transitionTo('SPLASH')
      expect(gsm.getState()).toBe('GAME_OVER')
    })
  })

  describe('listener notification (BR-14)', () => {
    it('notifies listener on valid transition with correct args', () => {
      const listener = vi.fn()
      gsm.onStateChange(listener)
      gsm.transitionTo('PLAYING')
      expect(listener).toHaveBeenCalledOnce()
      expect(listener).toHaveBeenCalledWith('PLAYING', 'SPLASH')
    })

    it('does not notify listener on invalid transition', () => {
      const listener = vi.fn()
      gsm.onStateChange(listener)
      gsm.transitionTo('GAME_OVER') // invalid from SPLASH
      expect(listener).not.toHaveBeenCalled()
    })

    it('notifies multiple listeners', () => {
      const l1 = vi.fn()
      const l2 = vi.fn()
      gsm.onStateChange(l1)
      gsm.onStateChange(l2)
      gsm.transitionTo('PLAYING')
      expect(l1).toHaveBeenCalledOnce()
      expect(l2).toHaveBeenCalledOnce()
    })

    it('unsubscribe removes the listener', () => {
      const listener = vi.fn()
      const unsub = gsm.onStateChange(listener)
      unsub()
      gsm.transitionTo('PLAYING')
      expect(listener).not.toHaveBeenCalled()
    })

    it('does not crash if a listener throws', () => {
      gsm.onStateChange(() => { throw new Error('boom') })
      expect(() => gsm.transitionTo('PLAYING')).not.toThrow()
      expect(gsm.getState()).toBe('PLAYING')
    })
  })

  // ── PBT: Stateful state machine (PBT-06) ────────────────────────────────────

  describe('PBT — stateful state machine invariants', () => {
    type Command = 'start' | 'collide'

    const applyCommand = (m: GameStateManager, cmd: Command): void => {
      if (cmd === 'start') {
        const s = m.getState()
        if (s === 'SPLASH') m.startSession()
        else if (s === 'GAME_OVER') m.restartSession()
      } else {
        if (m.getState() === 'PLAYING') m.endSession()
      }
    }

    const validStates: GameState[] = ['SPLASH', 'PLAYING', 'GAME_OVER']

    it('state is always a valid GameState after any command sequence', () => {
      fc.assert(
        fc.property(
          fc.array(fc.constantFrom<Command>('start', 'collide'), { minLength: 0, maxLength: 20 }),
          (commands) => {
            const m = new GameStateManager()
            for (const cmd of commands) {
              applyCommand(m, cmd)
              expect(validStates).toContain(m.getState())
            }
          },
        ),
      )
    })

    it('full cycle repeats correctly N times', () => {
      fc.assert(
        fc.property(fc.integer({ min: 1, max: 10 }), (cycles) => {
          const m = new GameStateManager()
          for (let i = 0; i < cycles; i++) {
            m.startSession()
            expect(m.getState()).toBe('PLAYING')
            m.endSession()
            expect(m.getState()).toBe('GAME_OVER')
            m.restartSession()
            expect(m.getState()).toBe('PLAYING')
          }
        }),
      )
    })

    it('listeners notified exactly once per valid transition across random sequences', () => {
      fc.assert(
        fc.property(
          fc.array(fc.constantFrom<Command>('start', 'collide'), { minLength: 1, maxLength: 15 }),
          (commands) => {
            const m = new GameStateManager()
            let notified = 0
            m.onStateChange(() => { notified++ })
            let expected = 0
            for (const cmd of commands) {
              const before = m.getState()
              applyCommand(m, cmd)
              if (m.getState() !== before) expected++
            }
            expect(notified).toBe(expected)
          },
        ),
      )
    })
  })
})

// ── InputHandler ──────────────────────────────────────────────────────────────

describe('InputHandler', () => {
  let canvas: HTMLCanvasElement
  let handler: InputHandler

  beforeEach(() => {
    canvas = document.createElement('canvas')
    handler = new InputHandler(canvas)
  })

  it('dispatches FLAP on Space keydown', () => {
    const listener = vi.fn()
    handler.onAction(listener)
    handler.attach()
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', bubbles: true }))
    expect(listener).toHaveBeenCalledWith('FLAP')
    handler.detach()
  })

  it('does not dispatch on non-Space keydown', () => {
    const listener = vi.fn()
    handler.onAction(listener)
    handler.attach()
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Enter', bubbles: true }))
    expect(listener).not.toHaveBeenCalled()
    handler.detach()
  })

  it('dispatches FLAP on canvas pointerdown', () => {
    const listener = vi.fn()
    handler.onAction(listener)
    handler.attach()
    canvas.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))
    expect(listener).toHaveBeenCalledWith('FLAP')
    handler.detach()
  })

  it('unsubscribes listener correctly', () => {
    const listener = vi.fn()
    const unsub = handler.onAction(listener)
    handler.attach()
    unsub()
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', bubbles: true }))
    expect(listener).not.toHaveBeenCalled()
    handler.detach()
  })

  it('attach is idempotent — no double dispatch', () => {
    const listener = vi.fn()
    handler.onAction(listener)
    handler.attach()
    handler.attach()
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', bubbles: true }))
    expect(listener).toHaveBeenCalledTimes(1)
    handler.detach()
  })

  it('detach prevents further dispatch', () => {
    const listener = vi.fn()
    handler.onAction(listener)
    handler.attach()
    handler.detach()
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', bubbles: true }))
    expect(listener).not.toHaveBeenCalled()
  })
})
