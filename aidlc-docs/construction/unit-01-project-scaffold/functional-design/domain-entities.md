# UNIT-01: Project Scaffold — Domain Entities

## Entities Defined in UNIT-01

All domain entities for the game are defined as TypeScript interfaces in `src/types/index.ts`. They are data shapes only — no methods, no logic.

| Entity | Owner Unit | Description |
|--------|-----------|-------------|
| `GameState` | UNIT-02 (logic), UNIT-01 (type) | Enum: SPLASH / PLAYING / GAME_OVER |
| `GameAction` | UNIT-02 (logic), UNIT-01 (type) | Enum: FLAP / CONFIRM |
| `Rect` | UNIT-03 (logic), UNIT-01 (type) | Axis-aligned bounding box |
| `GhostyState` | UNIT-03 (logic), UNIT-01 (type) | Ghosty position + velocity |
| `WallPair` | UNIT-03 (logic), UNIT-01 (type) | Wall pair position + gap + scored flag |
| `PhysicsConfig` | UNIT-03 (logic), UNIT-01 (type) | Physics engine configuration |
| `WallConfig` | UNIT-03 (logic), UNIT-01 (type) | Wall manager configuration |
| `RenderConfig` | UNIT-04 (logic), UNIT-01 (type) | Renderer configuration |
| `StateChangeListener` | UNIT-02 (logic), UNIT-01 (type) | Callback type for state changes |
| `ActionListener` | UNIT-02 (logic), UNIT-01 (type) | Callback type for input actions |

All entities defined here — instantiated and used by later units.
