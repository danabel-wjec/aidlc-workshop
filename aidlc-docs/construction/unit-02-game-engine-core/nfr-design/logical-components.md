# UNIT-02: Game Engine Core — Logical Components

| Component | File | Logical Role |
|-----------|------|-------------|
| GameLoop | src/core/GameLoop.ts | rAF loop with delta-time cap, fail-safe try/catch, update→render orchestration |
| GameStateManager | src/core/GameStateManager.ts | State machine with transition table, listener registry, unsubscribe pattern |
| InputHandler | src/core/InputHandler.ts | DOM event → GameAction translation, preventDefault on Space, DI canvas param |
