# UNIT-02: Game Engine Core — Business Logic Model

## Overview
UNIT-02 provides the three pillars of the game's core loop: the frame-by-frame execution engine (GameLoop), the state machine governing what is happening in the game (GameStateManager), and the input translation layer (InputHandler).

---

## 1. Game Loop — requestAnimationFrame Model

The game loop uses the browser's `requestAnimationFrame` API. Each invocation receives a `DOMHighResTimeStamp`. Delta time (seconds elapsed since last frame) is computed as:

```
deltaTime = (currentTimestamp - previousTimestamp) / 1000
```

Delta time is **capped at 0.05s (50ms / 20fps minimum)** to prevent the physics "spiral of death" when the tab is backgrounded or the frame rate drops severely. This ensures the game never jumps Ghosty through a wall due to a large accumulated delta.

The loop runs the following ordered sequence each frame:
1. If state is `PLAYING`: call `update(deltaTime)` on all game systems
2. Always: call `render()` on the Renderer

The loop is started once and stopped only when explicitly halted (no restart of the rAF loop — state machine handles resets internally).

---

## 2. Game State Machine

### States and Transitions

```
           SPACEBAR/TAP
SPLASH ─────────────────────> PLAYING
  ^                              │
  │                        COLLISION
  │                              │
  └──── SPACEBAR/TAP ──── GAME_OVER
```

| Transition | Trigger | Action |
|-----------|---------|--------|
| SPLASH → PLAYING | CONFIRM input | Reset physics, walls, score; start gameplay |
| PLAYING → GAME_OVER | Collision detected | Finalise score, trigger audio |
| GAME_OVER → PLAYING | CONFIRM input | Reset physics, walls, score; restart gameplay |

**Invalid transitions** (e.g., PLAYING → SPLASH, SPLASH → GAME_OVER) are rejected silently — no state change occurs.

### State Entry Actions
Listeners registered via `onStateChange()` handle entry actions. The GameBootstrapper wires:
- On `PLAYING` entry: `PhysicsEngine.reset()`, `WallManager.reset()`, `ScoreManager.resetSession()`
- On `GAME_OVER` entry: `AudioManager.playGameOver()`

---

## 3. Input Handler — Action Dispatch Model

InputHandler maps raw browser events to game actions:

| Browser Event | Condition | Dispatched Action |
|--------------|-----------|------------------|
| `keydown` (Space, key=` `) | Any state | `FLAP` if PLAYING, `CONFIRM` if SPLASH or GAME_OVER |
| `pointerdown` on canvas | Any state | `FLAP` if PLAYING, `CONFIRM` if SPLASH or GAME_OVER |

**Key rules:**
- Space key `keydown` calls `event.preventDefault()` to prevent page scroll
- `pointerdown` is used (not `touchstart` + `click`) for unified mouse/touch handling
- InputHandler does not know about game state — it dispatches raw `FLAP` and `CONFIRM` actions; the action dispatch wiring in `main.ts` routes them correctly based on current state

---

## 4. Testable Properties (PBT-01)

| Property | Category | Description |
|----------|----------|-------------|
| State machine valid transitions | Invariant | Any sequence of CONFIRM/COLLISION inputs always results in a valid state (never undefined) |
| State machine no invalid transitions | Invariant | Invalid transition requests leave state unchanged |
| State sequence determinism | Idempotence | Same input sequence from SPLASH always produces same state sequence |
| Delta time cap | Invariant | `clampedDelta` is always in range `(0, 0.05]` for any positive raw delta |
| State change listeners always notified | Invariant | Every successful transition notifies all registered listeners exactly once |
