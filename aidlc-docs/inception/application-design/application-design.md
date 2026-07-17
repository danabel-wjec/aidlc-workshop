# Flappy Kiro — Application Design (Consolidated)

## Overview

Flappy Kiro is a browser-based HTML5 canvas game built with TypeScript and Vite. It uses no UI framework. All game logic is implemented as nine loosely-coupled classes wired together at startup by a `GameBootstrapper` in `src/main.ts`.

---

## Architecture Style

**Client-side single-page application — game loop architecture**

The game follows a classic game loop pattern:

```
each frame:
  update(deltaTime)  →  render()
```

State flows in one direction: input and physics mutate state; renderer reads state and draws. No component reads from the renderer.

---

## Directory Structure

```
src/
  main.ts                   # GameBootstrapper — entry point, wiring
  core/
    GameLoop.ts             # requestAnimationFrame loop + orchestration
    GameStateManager.ts     # state machine: SPLASH | PLAYING | GAME_OVER
    InputHandler.ts         # keyboard + touch/click input
  physics/
    PhysicsEngine.ts        # gravity, flap impulse, velocity, position
    CollisionDetector.ts    # AABB collision + boundary tests
  entities/
    WallManager.ts          # wall pair pool, spawn, scroll, recycle
  rendering/
    Renderer.ts             # all canvas drawing
  audio/
    AudioManager.ts         # HTMLAudioElement playback with error handling
  score/
    ScoreManager.ts         # session score + localStorage high score
  types/
    index.ts                # shared interfaces (Rect, WallPair, GhostyState, etc.)
  config/
    game.config.ts          # all tunable constants (gravity, speed, gap size, etc.)

index.html                  # canvas element, Google Fonts link (with SRI), meta tags
assets/
  ghosty.png
  jump.wav
  game_over.wav
```

---

## Components

See `components.md` for full definitions. Summary:

| # | Component | Layer | Purpose |
|---|-----------|-------|---------|
| 1 | GameLoop | Core | requestAnimationFrame loop, per-frame orchestration |
| 2 | GameStateManager | Core | State machine (SPLASH/PLAYING/GAME_OVER) |
| 3 | InputHandler | Core | Spacebar + tap/click → game actions |
| 4 | PhysicsEngine | Physics | Ghosty gravity, velocity, flap impulse |
| 5 | CollisionDetector | Physics | AABB wall + boundary collision tests |
| 6 | WallManager | Entities | Wall pair pool, spawn, scroll, score detection |
| 7 | Renderer | Rendering | All canvas drawing (all screens) |
| 8 | AudioManager | Audio | Sound playback with graceful degradation |
| 9 | ScoreManager | Score | Session score + localStorage high score |

---

## Services / Orchestration

See `services.md` for full details. Summary:

- **GameBootstrapper** (`main.ts`): wires all components, starts loop
- **GameLoop**: per-frame update → render coordinator
- **Action Dispatch**: InputHandler actions routed to components based on current state
- **State-Change Wiring**: component resets triggered on state transitions
- No external services, no backend, no network calls

---

## Component Dependencies

See `component-dependency.md` for full matrix and data flow diagrams. Key points:

- Leaf components (Physics, Audio, Score, Walls, Collision, Input) have **zero inter-dependencies**
- GameLoop is the composition root — it holds all component references
- Renderer is **read-only** — it never mutates component state
- Communication patterns: direct method calls (synchronous) + callbacks (InputHandler, GameStateManager)

---

## Key Design Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Language | TypeScript | Type safety for game state, physics types, config constants |
| Build tool | Vite | Fast dev server, ES module bundling, aligns with requirements |
| Rendering | HTML5 Canvas 2D API | Adequate for 2D sprite game; no framework overhead |
| Physics | Discrete gravity (Euler integration) | Simple, predictable, correct for casual game feel |
| Collision | AABB (axis-aligned bounding box) | Sufficient for rectangular walls and sprite hitbox |
| State machine | Explicit enum + transition validation | Prevents impossible state transitions; easy to test |
| Audio | HTMLAudioElement | No Web Audio API needed; simpler, wider mobile support |
| Persistence | localStorage | Meets high-score requirement; no backend needed |
| Input | Unified keyboard + pointer events | Covers desktop spacebar + mobile tap with single handler |
| Testing | Vitest + fast-check | Natural Vite companion; fast-check for PBT as required |

---

## Extension Compliance Notes (Application Design stage)

### Security
- SECURITY-04 (HTTP Security Headers): CSP, HSTS, X-Frame-Options, etc. configured in `index.html` meta tags and/or Vite dev server config — addressed in NFR Design
- SECURITY-10 (Supply Chain): All deps pinned in `package.json`; lock file committed — addressed in Project Scaffold unit
- SECURITY-13 (SRI): Google Fonts `<link>` will include `integrity` and `crossorigin` attributes — addressed in Renderer unit

### Resiliency
- RESILIENCY-09/10 (Graceful Degradation): AudioManager and ScoreManager both wrap operations in try/catch — fail-safe defaults built into component design

### PBT
- PBT-01 (Property Identification): Properties identifiable from this design:
  - PhysicsEngine: velocity clamping invariant, position boundedness
  - CollisionDetector: pure function — deterministic from inputs
  - ScoreManager: localStorage round-trip
  - GameStateManager: valid state transition sequences (stateful PBT)
  - WallManager: gap always within canvas bounds invariant
