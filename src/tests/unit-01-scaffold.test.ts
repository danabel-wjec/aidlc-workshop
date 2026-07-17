/**
 * UNIT-01 Scaffold Verification Tests
 *
 * Verifies the project scaffold is correctly configured:
 * - Vitest runs
 * - fast-check (PBT) is importable and functional
 * - GameConfig constants satisfy documented constraints (BR-01 to BR-06)
 */

import { describe, it, expect } from 'vitest'
import * as fc from 'fast-check'
import { GameConfig } from '../config/game.config'

describe('UNIT-01: Project Scaffold', () => {
  describe('GameConfig constraint validation (BR-01 to BR-06)', () => {
    it('BR-01: wallGapHeight must be greater than ghostyHeight', () => {
      expect(GameConfig.wallGapHeight).toBeGreaterThan(GameConfig.ghostyHeight)
    })

    it('BR-02: wallMinGapY must be >= 0', () => {
      expect(GameConfig.wallMinGapY).toBeGreaterThanOrEqual(0)
    })

    it('BR-03: gap bottom edge must be <= canvasHeight', () => {
      expect(GameConfig.wallMaxGapY + GameConfig.wallGapHeight).toBeLessThanOrEqual(
        GameConfig.canvasHeight,
      )
    })

    it('BR-04: flapImpulse must be > 0', () => {
      expect(GameConfig.flapImpulse).toBeGreaterThan(0)
    })

    it('BR-05: terminalVelocity must be > 0', () => {
      expect(GameConfig.terminalVelocity).toBeGreaterThan(0)
    })

    it('BR-06: all pixel dimension values must be positive', () => {
      expect(GameConfig.canvasWidth).toBeGreaterThan(0)
      expect(GameConfig.canvasHeight).toBeGreaterThan(0)
      expect(GameConfig.ghostyWidth).toBeGreaterThan(0)
      expect(GameConfig.ghostyHeight).toBeGreaterThan(0)
      expect(GameConfig.wallWidth).toBeGreaterThan(0)
    })
  })

  describe('PBT framework verification', () => {
    it('fast-check is functional — gap Y is always within canvas bounds for any random value in range', () => {
      fc.assert(
        fc.property(
          fc.integer({ min: GameConfig.wallMinGapY, max: GameConfig.wallMaxGapY }),
          (gapY) => {
            // Gap top must be within [minGapY, maxGapY]
            expect(gapY).toBeGreaterThanOrEqual(GameConfig.wallMinGapY)
            expect(gapY).toBeLessThanOrEqual(GameConfig.wallMaxGapY)
            // Gap bottom must be within canvas
            expect(gapY + GameConfig.wallGapHeight).toBeLessThanOrEqual(GameConfig.canvasHeight)
          },
        ),
      )
    })
  })
})
