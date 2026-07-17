# UNIT-02: Game Engine Core — Domain Entities

## Entities Owned by UNIT-02

### GameState (runtime value)
- Type defined in UNIT-01 types
- Values: `'SPLASH'` | `'PLAYING'` | `'GAME_OVER'`
- Owned and mutated only by GameStateManager

### GameAction (runtime value)
- Type defined in UNIT-01 types
- Values: `'FLAP'` | `'CONFIRM'`
- Produced by InputHandler; consumed by action dispatch wiring in main.ts

### Listener registrations
- `StateChangeListener[]` — held privately by GameStateManager
- `ActionListener[]` — held privately by InputHandler
- Both support multiple listeners; each `onX()` call returns an unsubscribe function

## No Persistent Data
UNIT-02 components hold only in-memory state. Nothing is written to localStorage or the DOM (beyond canvas, handled by Renderer in UNIT-04).
