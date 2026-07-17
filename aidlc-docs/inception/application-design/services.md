# Flappy Kiro — Services Design

## Overview

Flappy Kiro is a client-side browser game with no backend or network services. The "service layer" consists of the **GameLoop** acting as the top-level orchestrator, wiring all components together and coordinating the per-frame update/render cycle. A lightweight **GameBootstrapper** service handles application initialisation.

---

## Service 1: GameBootstrapper

**File**: `src/main.ts`  
**Role**: Application entry point. Responsible for wiring all components together and starting the game loop once DOM and assets are ready.

**Responsibilities**:
- Wait for `DOMContentLoaded`
- Retrieve and validate the `<canvas>` element
- Instantiate all components in dependency order
- Call `AudioManager.load()` and `Renderer.loadAssets()` (parallel, non-blocking)
- Attach `InputHandler` listeners
- Register `InputHandler` → `GameStateManager` → `PhysicsEngine` action wiring
- Register `GameStateManager` state-change listeners to coordinate component resets
- Start `GameLoop`

**Orchestration sequence**:
```
DOMContentLoaded
  → instantiate: ScoreManager, AudioManager, PhysicsEngine, WallManager,
                 CollisionDetector, GameStateManager, InputHandler, Renderer
  → parallel:   AudioManager.load(), Renderer.loadAssets()
  → wire:       InputHandler.onAction → dispatch FLAP / CONFIRM per state
  → wire:       GameStateManager.onStateChange → reset components on PLAYING start
  → GameLoop.start()
  → GameStateManager stays in SPLASH until first player input
```

---

## Service 2: GameLoop (Orchestrator)

**File**: `src/core/GameLoop.ts`  
**Role**: Per-frame coordinator. Calls update and render in the correct order each frame.

**Per-frame update order** (order matters for correctness):
1. `PhysicsEngine.update(deltaTime)` — advance Ghosty position and velocity
2. `WallManager.update(deltaTime)` — advance wall positions, spawn/recycle
3. `CollisionDetector.testWalls(ghosty, walls)` — check wall collisions
4. `CollisionDetector.testBoundaries(ghosty, canvasHeight)` — check boundary collisions
5. Score increment logic — if `passed` flag from collision detector, call `ScoreManager.increment()` and `WallManager.markScored(wallId)`
6. Collision hit → `GameStateManager.endSession()` + `AudioManager.playGameOver()`
7. `Renderer.render(...)` — draw frame

**Update runs only in PLAYING state.** In SPLASH and GAME_OVER, only render is called.

---

## Service 3: Action Dispatch (Input Wiring)

**Defined in**: `src/main.ts` (GameBootstrapper)  
**Role**: Translates InputHandler actions into component calls based on current game state.

```
FLAP action received:
  if state === PLAYING:
    PhysicsEngine.applyFlap()
    AudioManager.playFlap()

CONFIRM action received:
  if state === SPLASH:
    GameStateManager.startSession()
  if state === GAME_OVER:
    GameStateManager.restartSession()
```

---

## Service 4: State-Change Wiring

**Defined in**: `src/main.ts` (GameBootstrapper)  
**Role**: Reacts to game state transitions by resetting components.

```
onStateChange(PLAYING):
  PhysicsEngine.reset()
  WallManager.reset()
  ScoreManager.resetSession()

onStateChange(GAME_OVER):
  (no component reset needed — state preserved for game over screen display)
```

---

## No External Services

| External Concern | Approach |
|-----------------|---------|
| Persistence | localStorage (via ScoreManager — no network call) |
| Assets | Static files bundled by Vite, loaded via HTMLImageElement / HTMLAudioElement |
| Fonts | Google Fonts CDN (loaded via `<link>` in HTML with SRI hash) |
| Analytics / telemetry | None |
| Authentication | None |
| Backend API | None |
