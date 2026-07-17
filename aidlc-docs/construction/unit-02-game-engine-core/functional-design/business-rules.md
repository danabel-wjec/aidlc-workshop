# UNIT-02: Game Engine Core — Business Rules

| ID | Rule |
|----|------|
| BR-07 | Delta time must be capped at 0.05s — prevents spiral-of-death on slow frames |
| BR-08 | The game loop must call update() before render() each frame |
| BR-09 | Update() must only be called when state is PLAYING |
| BR-10 | SPLASH → PLAYING is the only valid transition from SPLASH |
| BR-11 | PLAYING → GAME_OVER is the only valid transition from PLAYING |
| BR-12 | GAME_OVER → PLAYING is the only valid transition from GAME_OVER |
| BR-13 | Invalid transition requests must be silently ignored (no throw, no state change) |
| BR-14 | All registered state-change listeners must be notified on every valid transition |
| BR-15 | InputHandler must prevent default browser scroll behaviour on Spacebar keydown |
| BR-16 | InputHandler dispatches FLAP and CONFIRM — it does not directly mutate game state |
