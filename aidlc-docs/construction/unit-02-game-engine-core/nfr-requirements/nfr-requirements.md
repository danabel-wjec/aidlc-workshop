# UNIT-02: Game Engine Core — NFR Requirements

## Performance (NFR-01)
- Game loop must maintain 60fps on modern hardware; delta time cap at 0.05s prevents runaway physics
- `requestAnimationFrame` is the only timing mechanism — no `setInterval` or `setTimeout` in the game loop
- State-change listener notification must complete synchronously within the same frame

## Accessibility (NFR-02 — WCAG 2.1 AA)
- Spacebar must be the primary game control (keyboard-accessible — US-11)
- `event.preventDefault()` on Spacebar prevents page scroll without removing the event from the game
- All interactive states (SPLASH, PLAYING, GAME_OVER) must be reachable by keyboard alone

## Security (SECURITY-15)
- All external calls and DOM event handlers must have explicit error handling
- InputHandler must gracefully handle missing canvas element (null check before attaching listeners)

## Resiliency (RESILIENCY-09/10)
- GameStateManager must never throw on invalid transition — fail silently (BR-13)
- GameLoop must not crash if any component's update/render throws — wrap in try/catch with console.error

## Testability (PBT-06: Stateful PBT)
- GameStateManager must be fully testable without a DOM or canvas
- InputHandler must accept a canvas element as a constructor parameter (dependency injection for testing)
- All state transitions must be exercisable via public API without needing the game loop running
