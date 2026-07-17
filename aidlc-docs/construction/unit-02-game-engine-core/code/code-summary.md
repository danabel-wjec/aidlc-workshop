# UNIT-02: Game Engine Core — Code Summary

## Files Created

| File | Purpose |
|------|---------|
| `src/core/GameStateManager.ts` | State machine: SPLASH/PLAYING/GAME_OVER, transition table, listener registry, unsubscribe pattern |
| `src/core/InputHandler.ts` | Keyboard + pointer event → FLAP action, idempotent attach/detach, DI canvas param |
| `src/core/GameLoop.ts` | rAF loop, delta-time cap (50ms), fail-safe try/catch, update→render orchestration |
| `src/tests/unit-02-game-engine-core.test.ts` | 25 tests: valid transitions, invalid silent-fail, listener notification, PBT stateful sequences, InputHandler |

## Verification Results
- `vitest run` — PASS (32/32 tests: 7 UNIT-01 + 25 UNIT-02)

## Stories Implemented
- US-02 (start game from splash) — GameStateManager.startSession() + InputHandler CONFIRM
- US-03 (flap via Spacebar) — InputHandler Space keydown → FLAP
- US-04 (flap via tap/click) — InputHandler pointerdown → FLAP
- US-09 (restart from game over) — GameStateManager.restartSession()
- US-11 (keyboard accessibility) — InputHandler, event.preventDefault() on Space

## PBT Coverage (PBT-06)
- State always valid GameState after any command sequence
- Full cycle repeats correctly N times
- Listeners notified exactly once per valid transition across random sequences
