# Flappy Kiro — Units of Work

## Deployment Model
Single deployable application — all units are logical modules within one Vite project. Units are sequenced for implementation: each unit builds on the previous.

## Code Organisation Strategy
```
src/
  config/       game.config.ts  (Unit 1)
  types/        index.ts        (Unit 1)
  core/                         (Unit 2)
  physics/                      (Unit 3)
  entities/                     (Unit 3)
  rendering/                    (Unit 4)
  audio/                        (Unit 5)
  score/                        (Unit 5)
  main.ts                       (Unit 2 — wired in Unit 5 completion)
index.html                      (Unit 1)
```

---

## Unit 1: Project Scaffold

**ID**: UNIT-01  
**Scope**: Project setup, tooling, configuration, and static HTML shell  
**Source files**:
- `package.json` — Vite + TypeScript + Vitest + fast-check, all deps pinned to exact versions
- `tsconfig.json` — TypeScript config
- `vite.config.ts` — Vite build config, dev server headers (CSP, security headers)
- `index.html` — canvas element, Google Fonts `<link>` with SRI hash, accessibility meta, canvas fallback text
- `src/config/game.config.ts` — all tunable game constants (gravity, scroll speed, gap size, etc.)
- `src/types/index.ts` — shared TypeScript interfaces (Rect, WallPair, GhostyState, GameState, configs)
- `.gitignore`, `README.md`

**Definition of Done**:
- `npm install` succeeds with exact-pinned deps and lock file
- `npm run dev` starts Vite dev server with no errors
- `npm run build` produces `dist/` with no errors
- `npm run test` runs Vitest with no errors (no tests yet — just framework wired)
- `index.html` contains `<canvas>` with fallback text, correct `<title>`, and Google Fonts link with SRI
- All security headers configured in Vite dev server and build output

---

## Unit 2: Game Engine Core

**ID**: UNIT-02  
**Scope**: Game loop, state machine, and input handling  
**Source files**:
- `src/core/GameLoop.ts`
- `src/core/GameStateManager.ts`
- `src/core/InputHandler.ts`
- `src/main.ts` (partial — entry point, bootstrapper scaffold; fully wired in Unit 5)

**Definition of Done**:
- Game loop runs at ~60fps (requestAnimationFrame)
- State machine correctly transitions SPLASH → PLAYING → GAME_OVER → PLAYING
- Invalid transitions throw or are silently rejected (no illegal state)
- Spacebar and tap/click both dispatch FLAP and CONFIRM actions
- Unit tests cover all valid and invalid state transitions
- PBT covers stateful state machine sequences

---

## Unit 3: Physics and Entities

**ID**: UNIT-03  
**Scope**: Ghosty physics, wall management, and collision detection  
**Source files**:
- `src/physics/PhysicsEngine.ts`
- `src/physics/CollisionDetector.ts`
- `src/entities/WallManager.ts`

**Definition of Done**:
- Ghosty descends under gravity each frame and ascends on flap impulse
- Velocity clamped to terminal velocity — never exceeds maximum downward speed
- Wall pairs spawn at regular intervals, scroll left, and are recycled when off-screen
- Gap Y position always within safe canvas bounds (never off-screen)
- AABB collision correctly detects wall and boundary hits
- Passed-wall detection correctly identifies when Ghosty clears a gap
- Unit tests cover physics step, flap impulse, boundary conditions
- PBT covers physics invariants (velocity bounds, position monotonicity) and gap placement invariant

---

## Unit 4: Rendering

**ID**: UNIT-04  
**Scope**: All canvas drawing — background, Ghosty, walls, all UI screens  
**Source files**:
- `src/rendering/Renderer.ts`

**Definition of Done**:
- Splash screen renders correctly (black BG, retro font title, start prompt)
- Gameplay renders: scrolling parallax background, Ghosty sprite, ghost-house walls, score at bottom-right
- Game over screen renders: "Game Over", final score, high score, restart prompt
- Pac-Man arcade colour palette applied throughout (black BG, yellow/white/neon accent)
- All text meets WCAG 2.1 AA contrast ratio (4.5:1 minimum)
- Ghosty sprite loads from assets/ghosty.png; graceful fallback if load fails
- Canvas scales correctly across desktop and mobile viewports

---

## Unit 5: Audio and Score

**ID**: UNIT-05  
**Scope**: Audio playback, score management, localStorage persistence, and final main.ts wiring  
**Source files**:
- `src/audio/AudioManager.ts`
- `src/score/ScoreManager.ts`
- `src/main.ts` (completed — all components wired together)

**Definition of Done**:
- jump.wav plays on flap; game_over.wav plays on collision
- Audio failures (load error, play error, browser block) caught silently — game continues
- Score increments correctly per wall pass; resets on new session
- High score read from localStorage on init; updated when beaten
- localStorage read/write errors caught silently — game continues with in-memory score
- PBT covers localStorage round-trip for high score serialisation
- Full game playable end-to-end: splash → play → score → game over → replay
- `npm run build` passes; `npm run test` passes all unit + PBT tests
