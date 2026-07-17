# Flappy Kiro — Integration Test Instructions

## Purpose
Verify that all 5 units work together correctly when wired by the GameBootstrapper in `main.ts`.

## Integration Test Scenarios

### Scenario 1: Full Game Cycle (Manual)
**Description**: Complete player journey from splash to game over to restart.

**Test Steps**:
1. Run `npm run dev` → open http://localhost:5173
2. **Splash Screen**: Verify "FLAPPY KIRO" title and "Press SPACE or Tap to Start" shown
3. Press Space → game starts, Ghosty descends
4. Press Space repeatedly → Ghosty flaps, jump.wav plays each time
5. Navigate through 3+ wall gaps → verify score increments in bottom-right
6. Intentionally collide with a wall → verify:
   - game_over.wav plays
   - "GAME OVER" screen shows with correct score and high score
7. Press Space → game restarts, score resets to 0, high score preserved
8. Close and reopen browser → verify high score persists from localStorage

### Scenario 2: Mobile Touch (Manual)
**Description**: Verify tap-to-flap works on mobile or via browser DevTools touch emulation.

**Test Steps**:
1. Open Chrome DevTools → Toggle device toolbar (Ctrl+Shift+M)
2. Select a mobile viewport (e.g., iPhone 14, 390×844)
3. Verify canvas fills the screen without horizontal scrolling (US-12)
4. Tap splash screen → game starts
5. Tap repeatedly → Ghosty flaps
6. Tap game over screen → restarts

### Scenario 3: Accessibility Check (Manual)
**Description**: Verify WCAG 2.1 AA compliance.

**Test Steps**:
1. Open browser → navigate to game
2. **Contrast**: Use browser DevTools or a contrast checker tool to verify:
   - Yellow score text (#FFE000) on black (#000000): ratio = 14.7:1 ✓ (exceeds 4.5:1)
   - White text (#FFFFFF) on black (#000000): ratio = 21:1 ✓ (exceeds 4.5:1)
3. **Keyboard**: Play entire game using only Spacebar — no mouse needed
4. **Screen reader**: Verify `<title>` reads "Flappy Kiro" and canvas fallback text is announced
5. **No flashing**: Confirm no rapid full-screen colour changes during gameplay

### Scenario 4: Audio Graceful Degradation (Manual)
**Description**: Verify game continues working when audio is blocked.

**Test Steps**:
1. Open Chrome → Settings → Site Settings → Sound → Block for localhost
2. Open game → play through full cycle
3. Verify: no errors in console, game plays normally (silently)
4. Re-enable sound → verify audio resumes on next game session

### Scenario 5: localStorage Unavailable (Manual)
**Description**: Verify game handles localStorage failure gracefully.

**Test Steps**:
1. Open DevTools Console
2. Run: `Object.defineProperty(window, 'localStorage', { get: () => { throw new DOMException('SecurityError') } })`
3. Reload game → verify it loads and plays normally
4. Score and high score should work in-memory (not persist)

## Automated Integration Smoke Test (Future Enhancement)
For CI integration, a Playwright or Puppeteer test could automate the full game cycle:
- Load page → wait for splash → send Space keydown → wait for PLAYING state → verify score element visible → force collision → verify game over screen

This is documented as a future enhancement — currently integration testing is manual.
