# UNIT-05: Audio and Score — Code Summary

## Files Created

| File | Purpose |
|------|---------|
| `src/audio/AudioManager.ts` | Audio preload + playback with full graceful degradation |
| `src/score/ScoreManager.ts` | Session score + localStorage high score with error handling |
| `src/main.ts` (completed) | GameBootstrapper — instantiates all 9 components, wires action dispatch + state changes, starts loop |
| `src/tests/unit-05-audio-score.test.ts` | 15 tests: AudioManager graceful fail, ScoreManager logic + 3 PBT round-trip tests |

## Verification Results
- `tsc --noEmit` — PASS (0 errors, all 14 modules type-check)
- `vite build` — PASS (dist/ produced: 12.17 kB JS gzipped to 4.12 kB)
- `vitest run` — PASS (82/82 tests cumulative across all 5 units)

## Stories Implemented
- US-06 (score increment) — ScoreManager.increment()
- US-08 (high score persistence) — ScoreManager localStorage read/write
- US-14 (audio feedback) — AudioManager.playFlap() / playGameOver()
- US-15 (audio graceful degradation) — all try/catch wrappers

## PBT Coverage (PBT-02: Round-Trip)
- Any non-negative score written to localStorage reads back correctly
- N increments always result in score=N and highScore=N
- resetSession never affects high score across any session sequence

## Full Game Wiring
- main.ts bootstraps all components and wires:
  - InputHandler FLAP → PhysicsEngine.applyFlap() + AudioManager.playFlap() (PLAYING)
  - InputHandler FLAP → GameStateManager.startSession() (SPLASH)
  - InputHandler FLAP → GameStateManager.restartSession() (GAME_OVER)
  - State → PLAYING: reset physics, walls, score
  - State → GAME_OVER: play game over sound
- Game is now fully playable end-to-end
