# UNIT-02: Game Engine Core — Tech Stack Decisions

| Concern | Decision | Rationale |
|---------|----------|-----------|
| Loop timing | `requestAnimationFrame` | Browser-native, syncs to display refresh, pauses when tab backgrounded |
| Delta time cap | 0.05s (50ms) | Prevents physics spiral-of-death on slow frames / tab switches |
| Event handling | `pointerdown` + `keydown` | Single pointer event covers mouse + touch; no separate touch/click handling |
| State machine | Explicit enum + transition table | Clear, testable, no impossible states |
| Listener pattern | Array of callbacks + unsubscribe function | Simple, zero dependencies, testable |
| Error handling | Silent fail on invalid transition | Game must never crash on bad input |
