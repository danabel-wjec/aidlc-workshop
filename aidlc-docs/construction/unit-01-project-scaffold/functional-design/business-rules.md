# UNIT-01: Project Scaffold — Business Rules

## Configuration Constraints

| Rule | Constraint | Rationale |
|------|-----------|-----------|
| BR-01 | `wallGapHeight` must be > `ghostyHeight` | Gap must be passable |
| BR-02 | `wallMinGapY` must be >= 0 | Gap cannot start above canvas |
| BR-03 | `wallMaxGapY + wallGapHeight` must be <= `canvasHeight` | Gap must be fully within canvas |
| BR-04 | `flapImpulse` must be > 0 (upward = negative velocity) | Flap must move Ghosty up |
| BR-05 | `terminalVelocity` must be > 0 | Clamp is downward-only |
| BR-06 | All pixel values must be positive integers | Canvas coordinate system |

These rules are enforced at compile time via TypeScript `as const` and validated in unit tests for UNIT-03 (which uses these values).

## No Runtime Business Rules in UNIT-01
All runtime logic is in subsequent units. UNIT-01 only establishes the constants and types that those units depend on.
