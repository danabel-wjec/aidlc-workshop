# UNIT-03: Physics and Entities — Business Rules

| ID | Rule |
|----|------|
| BR-17 | velocityY must never exceed terminalVelocity (downward clamp) |
| BR-18 | Flap sets velocityY to -flapImpulse regardless of current velocity |
| BR-19 | Gap Y position must be in [minGapY, maxGapY] for every spawned wall pair |
| BR-20 | gapY + gapHeight must be <= canvasHeight for every spawned wall pair |
| BR-21 | Wall pairs with x + wallWidth < 0 are removed from the active list |
| BR-22 | CollisionDetector must not mutate any state — pure function (read-only) |
| BR-23 | A wall pair can only be scored once — markScored() is idempotent |
| BR-24 | Passed-wall detection returns the wall id of the first unscored passed pair, or null |
| BR-25 | Ghosty hitbox is inset by ghostyHitboxInset on all sides |
