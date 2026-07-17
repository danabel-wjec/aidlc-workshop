# UNIT-03: Physics and Entities — Code Summary

## Files Created

| File | Purpose |
|------|---------|
| `src/physics/PhysicsEngine.ts` | Euler gravity, flap impulse, terminal velocity clamp, inset hitbox, bad-delta guard |
| `src/physics/CollisionDetector.ts` | Pure AABB wall/boundary tests, passed-wall detection, no state mutation |
| `src/entities/WallManager.ts` | Wall pair pool, bounded gap spawn, left-scroll, recycle, markScored idempotent |
| `src/tests/unit-03-physics-entities.test.ts` | 29 tests including 4 PBT invariant tests |

## Verification Results
- `vitest run` — PASS (61/61 tests cumulative: UNIT-01 + UNIT-02 + UNIT-03)

## Stories Implemented
- US-05 (wall obstacles scroll, random gaps) — WallManager
- US-07 (collision ends game) — CollisionDetector

## PBT Coverage
- Velocity never exceeds terminalVelocity for any update sequence
- y increases monotonically without flap
- Flap always sets upward velocity regardless of current state
- Gap Y always within [minGapY, maxGapY] and gap bottom within canvas
- AABB overlap determinism (symmetry)
