# Flappy Kiro — Requirements Document

## Intent Analysis Summary

| Attribute | Value |
|---|---|
| **User Request** | Build a browser-based Flappy Bird clone called "Flappy Kiro" featuring a ghost character (Ghosty) navigating through wall obstacles |
| **Request Type** | New Project (Greenfield) |
| **Scope Estimate** | Single self-contained browser application |
| **Complexity Estimate** | Moderate — game loop, canvas rendering, physics simulation, collision detection, audio, scoring, persistence |
| **Requirements Depth** | Standard |

---

## Functional Requirements

### FR-01: Game Setup and Launch
- The game MUST be delivered as a browser-based application built with modern JavaScript using Vite as the build tool
- The game MUST run in any modern browser (Chrome, Firefox, Safari, Edge) without plugins
- The application MUST open with a **start/splash screen** displaying the game title "Flappy Kiro" and a prompt instructing the player to press Spacebar (or tap on mobile) to begin

### FR-02: Player Character — Ghosty
- The player character MUST be named Ghosty and rendered using the provided sprite: `assets/ghosty.png`
- Ghosty MUST continuously move to the right (the world scrolls left to simulate this)
- Ghosty MUST automatically descend under simulated gravity at all times
- Ghosty MUST ascend (flap) when the player presses the **Spacebar** key
- Ghosty MUST ascend (flap) when the player **taps or clicks** anywhere on the screen (mobile and desktop click support)

### FR-03: Obstacles — Walls
- Walls MUST appear as pairs: one upper wall and one lower wall, with a gap of equal size between them
- The gap MUST be placed at a **random height** each time a new pair of walls spawns
- All gaps MUST be the same fixed size
- Walls MUST scroll from right to left continuously to simulate forward movement
- New wall pairs MUST be generated at regular horizontal intervals ahead of the player

### FR-04: Collision Detection
- A collision MUST be detected when Ghosty's bounding box intersects with any wall (upper or lower)
- A collision MUST be detected when Ghosty touches or crosses the **bottom boundary** of the canvas (ground)
- A collision MUST also be triggered if Ghosty exits the **top boundary** of the canvas
- Any collision MUST immediately end the current game session

### FR-05: Scoring
- The player MUST earn **one point** for each pair of walls successfully passed through
- The current score MUST be displayed in the **bottom-right corner** of the screen during gameplay
- The all-time high score MUST be persisted using **localStorage** so it survives browser sessions
- The high score MUST be displayed on the Game Over screen

### FR-06: Game Over Screen
- Upon collision, the `assets/game_over.wav` sound MUST play
- A **Game Over screen** MUST be displayed showing:
  - The text "Game Over"
  - The player's final score for the current run
  - The all-time high score
  - A "Play Again" button (or Spacebar/tap instruction to restart)
- Pressing Spacebar or tapping the screen on the Game Over screen MUST restart the game from the beginning

### FR-07: Audio
- The **flap sound** (`assets/jump.wav`) MUST play each time Ghosty flaps
- The **game over sound** (`assets/game_over.wav`) MUST play when a collision ends the game
- Audio MUST NOT block gameplay or cause performance issues

### FR-08: Difficulty
- The game MUST use a **casual/easy** difficulty profile:
  - Forgiving (larger) gap size between walls
  - Slow scrolling speed
  - Gentle gravity (slow descent rate)
  - Moderate flap strength

### FR-09: Difficulty Progression
- Difficulty MUST remain **constant** throughout a session (no speed-up over time)

---

## Visual Design Requirements

### VD-01: Overall Theme — Pac-Man Arcade Style
- The overall visual style MUST follow the **classic Pac-Man arcade colour palette**:
  - **Background**: Black (`#000000`)
  - **Primary accent colours**: Bold yellow, bright white, and neon blue
  - **Font**: A pixelated/retro arcade font (e.g., "Press Start 2P" from Google Fonts, or equivalent)

### VD-02: Background
- The background MUST feature a **simple scrolling parallax effect** — e.g., scrolling dots, stars, or ghost-trail particles on a black background to evoke the Pac-Man maze aesthetic

### VD-03: Walls / Obstacles
- Walls MUST be styled as **ghost-house barriers** — dark-coloured blocks with a colour accent that visually complements the Ghosty sprite (e.g., dark purple/navy with a neon accent border or glow)

### VD-04: UI Text and Score Display
- All UI text (score, high score, title, game over) MUST use the retro arcade font defined in VD-01
- Score and labels MUST be rendered in bright white or yellow for visibility on the black background

### VD-05: Canvas Size
- The game canvas MUST be responsive — it SHOULD fill the viewport or a defined maximum area, maintaining the intended aspect ratio

---

## Non-Functional Requirements

### NFR-01: Performance
- The game loop MUST run at a stable **60 frames per second** on modern hardware
- Asset loading MUST complete before the start screen is shown (no mid-game asset pop-in)
- Audio latency MUST be imperceptible to the player (< 100ms from input to sound)

### NFR-02: Accessibility — WCAG 2.1 AA
- The game MUST meet **WCAG 2.1 AA** compliance:
  - All text elements (score, title, game over) MUST meet a minimum **contrast ratio of 4.5:1** against their background
  - All interactive controls MUST be **keyboard accessible** (Spacebar to flap, to start, to restart)
  - The game MUST include an accessible **title (`<title>`)** and a meaningful **`<canvas>` fallback text** for screen readers
  - The game MUST not use patterns known to trigger photosensitive seizures (no rapid full-screen flashing)
  - All non-text content (images) used outside the canvas MUST have alt text

### NFR-03: Browser Compatibility
- The game MUST function correctly on the **two most recent major versions** of Chrome, Firefox, Safari, and Edge

### NFR-04: Mobile Support
- The game MUST be playable on mobile devices via **tap-to-flap** interaction
- The canvas MUST scale correctly on common mobile viewport sizes (375px width and above)

### NFR-05: Build and Tooling
- The project MUST use **Vite** as the build tool
- The project MUST include a `package.json` with all dependencies pinned to **exact versions**
- A lock file (`package-lock.json` or `yarn.lock`) MUST be committed to version control
- The build MUST produce a distributable `dist/` folder via `npm run build`
- A dev server MUST be available via `npm run dev`

### NFR-06: Code Quality
- Code MUST be written in **JavaScript (ES2020+)** or **TypeScript**
- The game logic MUST be organised into clearly separated modules (game loop, physics, rendering, audio, score management)
- No unused dependencies MUST be included

### NFR-07: State Persistence
- High score MUST be stored in **localStorage** under a consistent key (e.g., `flappyKiro_highScore`)
- No server-side persistence is required

---

## Extension Requirements

### Security Extension — Applicable Rules Assessment
> **Note**: This is a client-side browser game with no backend, no user authentication, no API endpoints, and no server-side data stores. Many server-side security rules are N/A. The applicable rules are those governing client-side web security.

| Rule | Applicability |
|------|-------------|
| SECURITY-04: HTTP Security Headers | **APPLICABLE** — The serving infrastructure (Vite dev server + production static host) MUST set required security headers |
| SECURITY-09: Hardening / Misconfiguration Prevention | **APPLICABLE** — Production build must not expose source maps or internal details; error handling must not surface internals |
| SECURITY-10: Software Supply Chain | **APPLICABLE** — All npm dependencies must be pinned to exact versions; a lock file must exist; vulnerability scanning configured in CI |
| SECURITY-13: SRI for external CDN resources | **APPLICABLE** — Any external fonts or scripts loaded from CDNs must use SRI integrity attributes |
| SECURITY-15: Exception Handling | **APPLICABLE** — All async operations (audio loading, localStorage access) must have explicit error handling; fail-safe defaults |
| SECURITY-01, 02, 03, 05, 06, 07, 08, 11, 12, 14 | **N/A** — No backend, no auth, no data store, no network intermediaries, no API endpoints |

### Resiliency Extension — Applicable Rules Assessment
> **Note**: This is a single-page client-side game. There are no distributed services, no databases, no cloud infrastructure, and no multi-region topology concerns. Resiliency rules apply only to the extent relevant to a static web app.

| Rule | Applicability |
|------|-------------|
| RESILIENCY-01: Workload Classification | **APPLICABLE** — Single component: browser game. Criticality: Low. No revenue impact. |
| RESILIENCY-09: Dependency Isolation | **APPLICABLE** — Audio API failures must be handled gracefully; localStorage failures must degrade gracefully |
| RESILIENCY-10: Timeouts / Graceful Degradation | **APPLICABLE** — Asset loading must have timeout/error handling; game must function (silently) if audio fails to load |
| RESILIENCY-05, 06, 07, 08, 11, 12, 13, 14, 15 | **N/A** — No server infrastructure, no DR strategy, no multi-zone deployment, no monitoring infrastructure |
| RESILIENCY-02: RTO/RPO | **N/A** — Static client-side app; no stateful server workload requiring recovery targets |
| RESILIENCY-03, 04 | **CONDITIONALLY APPLICABLE** — A CI/CD pipeline for build+deploy is recommended; see NFR-05 |

### Property-Based Testing Extension
| Rule | Applicability |
|------|-------------|
| PBT-01: Property Identification | **APPLICABLE** — Physics calculations (gravity, velocity, position) and collision detection contain testable properties |
| PBT-02: Round-Trip Properties | **APPLICABLE** — Score serialization/deserialization to/from localStorage |
| PBT-03: Invariant Properties | **APPLICABLE** — Physics invariants (Ghosty never exceeds terminal velocity, position stays bounded), gap placement (gap always within canvas bounds) |
| PBT-06: Stateful Property Testing | **APPLICABLE** — Game state machine (idle → playing → game over → idle transitions) |
| PBT-07: Generator Quality | **APPLICABLE** — Domain generators for game state, physics inputs, wall configurations |
| PBT-08: Shrinking and Reproducibility | **APPLICABLE** — All PBT tests must use fast-check with seed logging |
| PBT-09: Framework Selection | **APPLICABLE** — **fast-check** is selected (integrates with Vitest, the natural testing companion to Vite) |
| PBT-04, 05, 10 | **APPLICABLE as appropriate** — Idempotency for score reset; oracle for simplified physics reference; complementary testing strategy |

---

## Constraints and Assumptions

- **Assets**: Use only the provided assets (`assets/ghosty.png`, `assets/jump.wav`, `assets/game_over.wav`). No external asset downloads required.
- **No backend**: The game is purely client-side. No server, no API, no database.
- **No user accounts**: No authentication, registration, or profiles.
- **Single player only**: No multiplayer or leaderboard beyond local high score.
- **English only**: No i18n requirements.
- **Open source fonts**: Retro arcade font must be loaded from Google Fonts or bundled — SRI required if loaded from CDN.

---

## Success Criteria

1. Game renders on a black background with Pac-Man arcade styling and Ghosty sprite
2. Ghosty descends automatically and ascends on Spacebar/tap
3. Wall pairs spawn at random gap heights and scroll from right to left
4. Score increments by 1 per wall pair passed and displays in bottom-right corner
5. Collision with walls or ground triggers Game Over screen with sound
6. Game Over screen shows final score, high score, and restart prompt
7. High score persists across browser sessions via localStorage
8. Game starts via Spacebar/tap from the splash screen
9. Mobile tap-to-flap works correctly
10. WCAG 2.1 AA contrast and keyboard accessibility requirements met
11. Build produces distributable via `npm run build`
12. All npm dependencies pinned to exact versions with lock file
