# UNIT-04: Rendering — Code Summary

## Files Created

| File | Purpose |
|------|---------|
| `src/rendering/Renderer.ts` | All canvas drawing: splash, gameplay, game over screens; Pac-Man theme; graceful sprite fallback |
| `src/tests/unit-04-rendering.test.ts` | 6 tests: instantiation, all 3 states render without errors, fallback, error on missing context |

## Verification Results
- `vitest run` — PASS (67/67 tests cumulative)

## Stories Implemented
- US-01 (splash screen display) — drawSplashScreen()
- US-06 (score display at bottom-right) — drawScore()
- US-10 (WCAG contrast) — yellow/white text on black BG (verified visually + contrast tools in Build & Test)
- US-12 (responsive canvas) — CSS-based scaling in index.html (UNIT-01), internal 480×640

## Visual Design
- Pac-Man arcade palette: black BG, neon purple ghost-house walls, yellow score, white text
- Parallax scrolling dots in dim purple
- Ghosty sprite with white circle fallback on load failure
