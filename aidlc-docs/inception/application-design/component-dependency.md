# Flappy Kiro — Component Dependencies

## Dependency Matrix

| Component | Depends On | Used By |
|-----------|-----------|---------|
| ScoreManager | — | GameStateManager, Renderer, GameLoop (via orchestrator) |
| AudioManager | — | GameLoop (action dispatch) |
| PhysicsEngine | — | GameLoop, CollisionDetector (reads state) |
| WallManager | — | GameLoop, CollisionDetector (reads walls) |
| CollisionDetector | — | GameLoop |
| GameStateManager | ScoreManager | GameLoop, InputHandler (via action dispatch), Renderer |
| InputHandler | — | GameLoop (action dispatch wiring) |
| Renderer | GameStateManager, ScoreManager | GameLoop |
| GameLoop | All components | — (top-level) |

**Key principle**: All leaf components (Physics, Audio, Score, Walls, Collision, Input) have zero dependencies on each other. Only GameLoop, GameStateManager, and Renderer have dependencies — and they are read-only consumers, not mutators, of the leaf components.

---

## Dependency Diagram

```
                    +------------------+
                    |   GameLoop       |  <-- top-level orchestrator
                    +------------------+
                    | update() / tick()|
                    +------------------+
                         |
         +---------------+---------------+
         |               |               |
         v               v               v
  +-------------+  +----------+  +---------------+
  |PhysicsEngine|  |WallManager|  |CollisionDetect|
  +-------------+  +----------+  +---------------+
         |               |               |
         +-------+-------+               |
                 |                       |
                 v                       |
         +-------+------+<--------------+
         |  Renderer    |
         +--------------+
         | reads state  |
         | from GSM,    |
         | Score, Phys, |
         | Walls        |
         +--------------+
                 ^
                 |
         +-------+-------+
         |               |
  +------+------+  +------------+
  |GameStateMgr |  |ScoreManager|
  +-------------+  +------------+
         ^
         |
  +------+------+
  |InputHandler |
  +-------------+
         ^
         |
  +------+------+
  |AudioManager |  (called on FLAP/GAME_OVER actions)
  +-------------+
```

---

## Communication Patterns

### Pattern 1: Direct Method Call (synchronous)
Used for: PhysicsEngine, WallManager, CollisionDetector, ScoreManager, AudioManager  
GameLoop calls their methods directly each frame. No events needed.

### Pattern 2: Callback/Listener (pub-sub)
Used for: GameStateManager.onStateChange, InputHandler.onAction  
Avoids tight coupling — GameLoop and action dispatch logic subscribe without GameStateManager/InputHandler knowing who is listening.

### Pattern 3: Read-Only Access
Used for: Renderer reads GhostyState, WallPairs, GameState, Score  
Renderer never writes to any component. All data flows one-way into the render call.

---

## Data Flow per Frame (PLAYING state)

```
InputHandler ──(FLAP action)──> PhysicsEngine.applyFlap()
                                AudioManager.playFlap()

GameLoop.tick()
  1. PhysicsEngine.update(dt)   ──> updates ghosty.y, ghosty.velocityY
  2. WallManager.update(dt)     ──> advances wall.x positions
  3. CollisionDetector          ──> reads ghosty rect + wall rects
       .testWalls()             ──> { hit, passed }
       .testBoundaries()        ──> boolean
  4. if passed:
       ScoreManager.increment()
       WallManager.markScored()
  5. if hit:
       GameStateManager.endSession()
       AudioManager.playGameOver()
  6. Renderer.render(
       state, ghostyState,
       walls, score, highScore,
       parallaxOffset
     )                          ──> draws canvas frame
```

---

## Coupling Analysis

| Coupling Risk | Assessment | Mitigation |
|--------------|-----------|-----------|
| GameLoop knows all components | Intentional — orchestrator pattern | GameLoop is the composition root; changes to components don't affect each other |
| Renderer reads many components | Read-only access only | Renderer cannot mutate state — safe coupling |
| GameStateManager ↔ ScoreManager | ScoreManager is stateless from GSM's perspective | ScoreManager injected into GSM constructor |
| InputHandler → DOM | Necessary browser coupling | Encapsulated in InputHandler; detach() cleans up |
