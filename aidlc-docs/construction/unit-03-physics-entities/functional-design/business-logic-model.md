# UNIT-03: Physics and Entities — Business Logic Model

## 1. Physics Engine — Discrete Gravity Model

Uses Euler integration with delta time. Each frame:

```
velocityY += gravity * deltaTime
velocityY = clamp(velocityY, -Infinity, terminalVelocity)   // downward clamp only
y += velocityY * deltaTime
```

On flap: `velocityY = -flapImpulse` (overrides current velocity — snappy feel).

Ghosty's x is fixed. Only y and velocityY change during gameplay.

**Collision hitbox** is inset by `ghostyHitboxInset` pixels on all sides — slightly smaller than the sprite for forgiving gameplay feel.

## 2. Wall Manager — Spawn and Scroll Model

Each frame: all active wall pairs advance left by `scrollSpeed * deltaTime`.

Spawn timer increments each frame. When `timer >= spawnInterval`, a new wall pair is created:
- `x` = `canvasWidth` (spawns just off the right edge)
- `gapY` = random integer in `[minGapY, maxGapY]`
- `gapHeight` = constant from config
- `scored` = false
- Timer resets to 0

Wall pairs with `x + wallWidth < 0` are removed from the active list (recycled).

## 3. Collision Detector — AABB Tests

### Wall collision
For each active wall pair, compute the upper wall rect and lower wall rect:
```
upperWall = { x: wall.x, y: 0,                    width: wall.width, height: wall.gapY }
lowerWall = { x: wall.x, y: wall.gapY+wall.gapHeight, width: wall.width, height: canvasHeight }
```
AABB overlap test: two rects overlap if neither is fully left/right/above/below the other.

### Boundary collision
- Ground: `ghosty.y + ghosty.height >= canvasHeight`
- Ceiling: `ghosty.y <= 0`

### Passed-wall detection
Ghosty has passed a wall pair when:
- `ghosty.x > wall.x + wall.width` (Ghosty's left edge clears the wall's right edge)
- `wall.scored === false`

Returns the `wall.id` of the passed pair (or null if none passed this frame).

## 4. Testable Properties (PBT-01)

| Property | Category | Description |
|----------|----------|-------------|
| Velocity never exceeds terminalVelocity | Invariant | After any number of update() calls with any deltaTime |
| Position advances monotonically without flap | Invariant | y increases each frame when no flap applied |
| Flap always sets velocityY to -flapImpulse | Invariant | Regardless of current velocity |
| Gap Y always within [minGapY, maxGapY] | Invariant | For any randomly spawned wall pair |
| Gap bottom never exceeds canvasHeight | Invariant | gapY + gapHeight <= canvasHeight always |
| AABB overlap is symmetric | Commutativity | overlap(A,B) === overlap(B,A) |
| No double-scoring | Idempotence | markScored() on same wall is idempotent |
