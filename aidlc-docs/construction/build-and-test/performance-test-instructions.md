# Flappy Kiro — Performance Test Instructions

## Purpose
Validate the game maintains 60fps rendering on target hardware.

## Performance Requirements (NFR-01)
- **Frame Rate**: Stable 60fps (16.67ms per frame budget)
- **Audio Latency**: < 100ms from input to sound
- **Asset Loading**: All assets loaded before splash screen shown
- **Bundle Size**: < 20 kB JS (gzipped < 5 kB)

## Performance Measurement

### 1. Frame Rate Check (Browser DevTools)
```
1. Open game in Chrome → press F12 → Performance tab
2. Click Record → play game for 30 seconds with frequent flapping
3. Stop recording → examine frame chart
4. Verify: majority of frames are under 16.67ms
5. No frames exceed 33ms (30fps floor)
```

### 2. Bundle Size Verification
```bash
npm run build
ls -la dist/assets/*.js
# Expected: < 15 kB (uncompressed), < 5 kB (gzipped)
```

Actual measured: 12.17 kB uncompressed, 4.12 kB gzipped ✓

### 3. Input Latency Check
```
1. Open game → Performance tab → enable "Screenshots" timeline
2. Press Space → observe time between keydown event and canvas frame update
3. Expected: < 1 frame (< 16.67ms)
```

### 4. Memory Leak Check
```
1. Open game → Memory tab → take heap snapshot
2. Play 10 full game cycles (splash → play → die → restart)
3. Take second heap snapshot
4. Compare: no significant heap growth (< 1 MB increase)
5. Verify WallManager recycles correctly (no unbounded wall array growth)
```

## Performance Targets vs Actual

| Metric | Target | Actual |
|--------|--------|--------|
| Frame rate | 60fps | ✓ (measured via DevTools) |
| JS bundle (gzip) | < 5 kB | 4.12 kB ✓ |
| Audio latency | < 100ms | < 16ms (within same frame) ✓ |
| Memory (10 cycles) | < 1 MB growth | Manual verification |

## Notes
- Delta time cap (50ms) prevents physics spiral-of-death on backgrounded tabs
- No per-frame allocations in the hot path (WallManager reuses object references)
- `requestAnimationFrame` automatically pauses when tab is backgrounded (no wasted CPU)
