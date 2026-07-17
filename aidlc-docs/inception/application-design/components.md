# Flappy Kiro — Component Definitions

## Overview

Flappy Kiro is structured as six loosely-coupled modules. All modules are plain ES2020+ JavaScript/TypeScript classes or objects with no framework dependencies. They communicate via direct method calls and a lightweight event/callback pattern where needed. The canvas is the sole rendering surface.

---

## Component 1: GameLoop

**File**: `src/core/GameLoop.ts`  
**Responsibility**: Owns the `requestAnimationFrame` loop, manages the master game clock, and dispatches per-frame update+render calls to all other components. Acts as the application entry point after DOM ready.

**Key Responsibilities**:
- Start, pause, and stop the animation loop
- Calculate delta time between frames
- Enforce a target of 60fps (cap delta to prevent spiral-of-death on slow frames)
- Coordinate the ordered update → render sequence each frame
- Hold references to all other components and wire them together

---

## Component 2: GameStateManager

**File**: `src/core/GameStateManager.ts`  
**Responsibility**: Owns the game state machine. Maintains the current state (SPLASH, PLAYING, GAME_OVER) and exposes transition methods. Emits state-change callbacks so other components can react without depending on each other.

**States**:
- `SPLASH` — start screen, awaiting player input
- `PLAYING` — active game session in progress
- `GAME_OVER` — collision occurred, game over screen showing

**Key Responsibilities**:
- Validate and execute state transitions
- Store per-session data: current score, high score loaded from ScoreManager
- Notify registered listeners on state change

---

## Component 3: InputHandler

**File**: `src/core/InputHandler.ts`  
**Responsibility**: Centralises all player input. Listens for keydown (Spacebar) and pointerdown (mouse click / touch tap) events. Translates raw browser events into game actions (FLAP, CONFIRM) and dispatches them to registered action listeners.

**Key Responsibilities**:
- Attach and detach DOM event listeners
- Map Spacebar and pointerdown → FLAP action during PLAYING state
- Map Spacebar and pointerdown → CONFIRM action during SPLASH and GAME_OVER states
- Prevent default browser scroll behaviour on Spacebar

---

## Component 4: PhysicsEngine

**File**: `src/physics/PhysicsEngine.ts`  
**Responsibility**: Computes Ghosty's vertical position and velocity each frame using a discrete gravity model. Also updates wall horizontal positions as they scroll. Does not perform collision detection — that is handled by CollisionDetector.

**Key Responsibilities**:
- Apply gravity to Ghosty's velocity each frame (scaled by delta time)
- Apply flap impulse to Ghosty's velocity when triggered
- Clamp Ghosty's velocity to a terminal velocity ceiling
- Advance wall positions leftward each frame at the configured scroll speed

---

## Component 5: CollisionDetector

**File**: `src/physics/CollisionDetector.ts`  
**Responsibility**: Performs axis-aligned bounding box (AABB) collision tests between Ghosty and all active walls, and boundary checks (ground and ceiling). Returns a boolean result — does not mutate state.

**Key Responsibilities**:
- Test Ghosty bounding box against each wall pair (upper and lower rects)
- Test Ghosty against the canvas bottom boundary (ground)
- Test Ghosty against the canvas top boundary (ceiling)
- Test whether Ghosty has fully passed a wall pair (for score increment)

---

## Component 6: WallManager

**File**: `src/entities/WallManager.ts`  
**Responsibility**: Manages the pool of active wall pairs. Spawns new wall pairs at timed intervals with randomly placed gaps, recycles off-screen wall pairs, and exposes the current wall list for physics and collision use.

**Key Responsibilities**:
- Track horizontal spawn timer and spawn new wall pairs when interval elapsed
- Generate random gap Y-position within safe canvas bounds
- Recycle (remove from active list) wall pairs that have scrolled off the left edge
- Award score point when Ghosty passes through a wall pair (checked via flag on wall pair)
- Expose `activePairs: WallPair[]` for use by PhysicsEngine and CollisionDetector

---

## Component 7: Renderer

**File**: `src/rendering/Renderer.ts`  
**Responsibility**: All canvas drawing. Renders the background, Ghosty sprite, walls, parallax layer, score overlay, splash screen, and game over screen each frame. Reads state from GameStateManager and entity positions from PhysicsEngine/WallManager — never mutates them.

**Key Responsibilities**:
- Clear and redraw the canvas each frame
- Draw scrolling parallax background (dots/stars on black)
- Draw Ghosty sprite at current position
- Draw wall pairs with ghost-house barrier style
- Draw score at bottom-right during PLAYING state
- Draw splash screen during SPLASH state
- Draw game over screen (final score, high score, restart prompt) during GAME_OVER state
- Load and cache the Ghosty sprite image

---

## Component 8: AudioManager

**File**: `src/audio/AudioManager.ts`  
**Responsibility**: Manages loading and playback of game audio files. All operations are wrapped in try/catch to ensure audio failures never crash the game.

**Key Responsibilities**:
- Preload `jump.wav` and `game_over.wav` as HTMLAudioElement instances
- Expose `playFlap()` and `playGameOver()` methods
- Catch and silently discard any Web Audio or HTMLAudioElement errors
- Handle browsers that block autoplay (no throw — degrade silently)

---

## Component 9: ScoreManager

**File**: `src/score/ScoreManager.ts`  
**Responsibility**: Manages the current session score and the persistent all-time high score. Reads and writes high score to localStorage with error handling for unavailable storage.

**Key Responsibilities**:
- Maintain current session score (increment, reset)
- Read high score from localStorage on initialisation
- Write updated high score to localStorage when a new record is set
- Handle localStorage unavailability (SecurityError, QuotaExceededError) gracefully
- Expose current score and high score as readable properties

---

## Component Summary Table

| Component | File | Layer | Depends On |
|-----------|------|-------|-----------|
| GameLoop | src/core/GameLoop.ts | Core | All components |
| GameStateManager | src/core/GameStateManager.ts | Core | ScoreManager |
| InputHandler | src/core/InputHandler.ts | Core | — |
| PhysicsEngine | src/physics/PhysicsEngine.ts | Physics | — |
| CollisionDetector | src/physics/CollisionDetector.ts | Physics | — |
| WallManager | src/entities/WallManager.ts | Entities | — |
| Renderer | src/rendering/Renderer.ts | Rendering | GameStateManager, ScoreManager |
| AudioManager | src/audio/AudioManager.ts | Audio | — |
| ScoreManager | src/score/ScoreManager.ts | Score | — |
