# UNIT-03: Physics and Entities — Logical Components

| Component | File | Role |
|-----------|------|------|
| PhysicsEngine | src/physics/PhysicsEngine.ts | Euler gravity, flap impulse, velocity clamp, inset hitbox |
| CollisionDetector | src/physics/CollisionDetector.ts | Pure AABB tests for walls, boundaries, passed-wall detection |
| WallManager | src/entities/WallManager.ts | Wall pair pool, bounded gap spawn, scroll, recycle |
