# Flappy Kiro — Unit of Work Dependencies

## Dependency Matrix

| Unit | Depends On | Reason |
|------|-----------|--------|
| UNIT-01: Project Scaffold | — | Foundation — no dependencies |
| UNIT-02: Game Engine Core | UNIT-01 | Requires project structure, types, and config |
| UNIT-03: Physics and Entities | UNIT-01 | Requires types (Rect, WallPair, GhostyState) and config constants |
| UNIT-04: Rendering | UNIT-01, UNIT-02, UNIT-03 | Requires types, GameState from core, entity/physics state shapes |
| UNIT-05: Audio and Score | UNIT-01, UNIT-02, UNIT-03, UNIT-04 | Completes main.ts wiring — needs all components instantiable |

## Implementation Sequence

```
UNIT-01 (Project Scaffold)
    |
    v
UNIT-02 (Game Engine Core)    UNIT-03 (Physics and Entities)
         \                         /
          \                       /
           v                     v
           UNIT-04 (Rendering)
                    |
                    v
           UNIT-05 (Audio and Score)
                    |
                    v
              [Build and Test]
```

UNIT-02 and UNIT-03 can be developed in parallel after UNIT-01 is complete — they have no dependency on each other.

## Implementation Notes

- **Sequential prerequisite**: UNIT-01 must be fully complete before any other unit starts (provides tsconfig, package.json, shared types, config)
- **Parallel opportunity**: UNIT-02 and UNIT-03 can overlap once UNIT-01 is done
- **Integration point**: UNIT-05 is where all components are wired in `main.ts` — full end-to-end gameplay becomes testable here
- **Test isolation**: Each unit has its own tests; UNIT-05 includes integration smoke test
