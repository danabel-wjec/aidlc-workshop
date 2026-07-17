# UNIT-03: Physics and Entities — NFR Requirements

## Performance
- PhysicsEngine.update() and CollisionDetector tests must complete within a single frame budget (~16ms total for all systems)
- WallManager must use a simple array pool — no object allocation per frame after initial spawn

## Correctness / Testability
- CollisionDetector must be a pure stateless class — no side effects, fully testable with plain objects
- PhysicsEngine must be testable without DOM or canvas
- WallManager gap generation must be deterministic given a seeded RNG (for PBT reproducibility)

## Resiliency
- WallManager must never produce a gap that is fully or partially outside the canvas (BR-19, BR-20)
- PhysicsEngine must never produce NaN position/velocity (guard against zero or negative deltaTime)
