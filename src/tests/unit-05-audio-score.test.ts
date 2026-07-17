/**
 * UNIT-05: Audio and Score Tests
 *
 * Covers:
 * - AudioManager: graceful degradation when Audio constructor or play fails
 * - ScoreManager: increment, reset, high score tracking
 * - ScoreManager: PBT localStorage round-trip (PBT-02)
 * - ScoreManager: graceful degradation on localStorage failure
 */

import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import * as fc from 'fast-check'
import { AudioManager } from '../audio/AudioManager'
import { ScoreManager } from '../score/ScoreManager'

// ── AudioManager ──────────────────────────────────────────────────────────────

describe('AudioManager', () => {
  it('load() resolves even when Audio constructor is unavailable', async () => {
    const manager = new AudioManager('nonexistent.wav', 'nonexistent.wav')
    // In jsdom, Audio may not work perfectly — load should still resolve
    await expect(manager.load()).resolves.toBeUndefined()
  })

  it('playFlap() does not throw when audio is not loaded', () => {
    const manager = new AudioManager('bad.wav', 'bad.wav')
    expect(() => manager.playFlap()).not.toThrow()
  })

  it('playGameOver() does not throw when audio is not loaded', () => {
    const manager = new AudioManager('bad.wav', 'bad.wav')
    expect(() => manager.playGameOver()).not.toThrow()
  })
})

// ── ScoreManager ──────────────────────────────────────────────────────────────

describe('ScoreManager', () => {
  const testKey = 'test_flappyKiro_highScore'

  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    localStorage.clear()
  })

  it('starts with score 0 and high score 0', () => {
    const sm = new ScoreManager(testKey)
    expect(sm.getCurrentScore()).toBe(0)
    expect(sm.getHighScore()).toBe(0)
  })

  it('increment increases score by 1', () => {
    const sm = new ScoreManager(testKey)
    sm.increment()
    expect(sm.getCurrentScore()).toBe(1)
    sm.increment()
    expect(sm.getCurrentScore()).toBe(2)
  })

  it('increment updates high score when current exceeds it', () => {
    const sm = new ScoreManager(testKey)
    sm.increment()
    sm.increment()
    sm.increment()
    expect(sm.getHighScore()).toBe(3)
  })

  it('resetSession resets current score but not high score', () => {
    const sm = new ScoreManager(testKey)
    sm.increment()
    sm.increment()
    sm.increment()
    sm.resetSession()
    expect(sm.getCurrentScore()).toBe(0)
    expect(sm.getHighScore()).toBe(3)
  })

  it('high score persists across instances via localStorage', () => {
    const sm1 = new ScoreManager(testKey)
    sm1.increment()
    sm1.increment()
    sm1.increment()
    expect(sm1.getHighScore()).toBe(3)

    // New instance reads persisted high score
    const sm2 = new ScoreManager(testKey)
    expect(sm2.getHighScore()).toBe(3)
  })

  it('handles corrupted localStorage value gracefully', () => {
    localStorage.setItem(testKey, 'not_a_number')
    const sm = new ScoreManager(testKey)
    expect(sm.getHighScore()).toBe(0) // graceful fallback
  })

  it('handles negative localStorage value gracefully', () => {
    localStorage.setItem(testKey, '-5')
    const sm = new ScoreManager(testKey)
    expect(sm.getHighScore()).toBe(0) // clamped to 0
  })

  it('handles localStorage unavailability gracefully', () => {
    // Mock localStorage.getItem to throw
    const spy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('SecurityError')
    })

    const sm = new ScoreManager(testKey)
    expect(sm.getHighScore()).toBe(0) // graceful fallback
    spy.mockRestore()
  })

  it('handles localStorage.setItem failure gracefully', () => {
    const sm = new ScoreManager(testKey)
    const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('QuotaExceededError')
    })

    // Should not throw even though persistence fails
    expect(() => sm.increment()).not.toThrow()
    expect(sm.getCurrentScore()).toBe(1)
    spy.mockRestore()
  })

  // ── PBT: localStorage round-trip (PBT-02) ──────────────────────────────────

  describe('PBT — localStorage round-trip', () => {
    it('any non-negative score written to localStorage can be read back correctly', () => {
      fc.assert(
        fc.property(fc.integer({ min: 0, max: 10000 }), (score) => {
          localStorage.clear()
          // Write
          localStorage.setItem(testKey, String(score))
          // Read via new ScoreManager instance
          const sm = new ScoreManager(testKey)
          expect(sm.getHighScore()).toBe(score)
        }),
      )
    })

    it('incrementing N times always results in score=N and highScore=N', () => {
      fc.assert(
        fc.property(fc.integer({ min: 1, max: 50 }), (n) => {
          localStorage.clear()
          const sm = new ScoreManager(testKey)
          for (let i = 0; i < n; i++) sm.increment()
          expect(sm.getCurrentScore()).toBe(n)
          expect(sm.getHighScore()).toBe(n)
        }),
      )
    })

    it('resetSession does not affect high score for any score sequence', () => {
      fc.assert(
        fc.property(
          fc.array(fc.integer({ min: 1, max: 10 }), { minLength: 1, maxLength: 5 }),
          (sessionLengths) => {
            localStorage.clear()
            const sm = new ScoreManager(testKey)
            let maxScore = 0
            for (const len of sessionLengths) {
              for (let i = 0; i < len; i++) sm.increment()
              maxScore = Math.max(maxScore, sm.getCurrentScore())
              sm.resetSession()
            }
            expect(sm.getHighScore()).toBe(maxScore)
            expect(sm.getCurrentScore()).toBe(0)
          },
        ),
      )
    })
  })
})
