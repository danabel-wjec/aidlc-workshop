# Flappy Kiro — Unit of Work Story Map

## Story-to-Unit Mapping

| Story ID | Title | Primary Unit | Supporting Units |
|----------|-------|-------------|-----------------|
| US-01 | Splash Screen Display | UNIT-04 (Renderer) | UNIT-02 (state), UNIT-01 (HTML shell) |
| US-02 | Start Game from Splash | UNIT-02 (GameStateManager, InputHandler) | UNIT-04 (renders transition) |
| US-03 | Flap via Spacebar | UNIT-02 (InputHandler) | UNIT-03 (PhysicsEngine.applyFlap) |
| US-04 | Flap via Tap or Click | UNIT-02 (InputHandler) | UNIT-03 (PhysicsEngine.applyFlap) |
| US-05 | Wall Obstacles Scroll and Present Random Gaps | UNIT-03 (WallManager, PhysicsEngine) | UNIT-04 (renders walls) |
| US-06 | Score Increments per Wall Pair Passed | UNIT-05 (ScoreManager) | UNIT-03 (CollisionDetector.passed), UNIT-04 (renders score) |
| US-07 | Collision Ends the Game | UNIT-03 (CollisionDetector) | UNIT-02 (state transition), UNIT-05 (audio), UNIT-04 (game over screen) |
| US-08 | High Score Persisted and Shown | UNIT-05 (ScoreManager) | UNIT-04 (renders high score) |
| US-09 | Restart from Game Over Screen | UNIT-02 (GameStateManager) | UNIT-03 (reset), UNIT-05 (score reset), UNIT-04 (screen transition) |
| US-10 | Text Contrast Meets WCAG 2.1 AA | UNIT-04 (Renderer colour choices) | UNIT-01 (font loading) |
| US-11 | Full Keyboard Accessibility | UNIT-02 (InputHandler) | UNIT-01 (HTML meta, no scroll hijack) |
| US-12 | Responsive Canvas Scales to Viewport | UNIT-04 (Renderer canvas sizing) | UNIT-01 (HTML/CSS viewport meta) |
| US-13 | Screen Reader Accessible Page Structure | UNIT-01 (index.html) | — |
| US-14 | Audio Feedback on Flap and Game Over | UNIT-05 (AudioManager) | UNIT-02 (action dispatch triggers) |
| US-15 | Audio Failure Does Not Break Gameplay | UNIT-05 (AudioManager) | — |

## Coverage by Unit

### UNIT-01: Project Scaffold
- US-13 (screen reader accessible HTML structure)
- Supports: US-01, US-10, US-11, US-12

### UNIT-02: Game Engine Core
- US-02 (start game from splash)
- US-03 (flap via Spacebar)
- US-04 (flap via tap/click)
- US-09 (restart from game over)
- US-11 (keyboard accessibility — input handler)
- Supports: US-07 (state transition on collision), US-14 (action dispatch)

### UNIT-03: Physics and Entities
- US-05 (wall obstacles scroll, random gaps)
- US-07 (collision detection — primary)
- Supports: US-03, US-04 (applyFlap), US-06 (passed-wall detection)

### UNIT-04: Rendering
- US-01 (splash screen display)
- US-06 (score display)
- US-10 (WCAG contrast — colour choices)
- US-12 (responsive canvas)
- Supports: US-02, US-05, US-07, US-08, US-09 (all visual transitions)

### UNIT-05: Audio and Score
- US-06 (score increment tracking)
- US-08 (high score persistence)
- US-14 (audio feedback)
- US-15 (audio graceful degradation)
- Supports: US-07 (game_over.wav), US-09 (score reset)

## All Stories Assigned ✓
All 15 user stories (US-01 through US-15) are assigned to at least one unit. No orphan stories.
