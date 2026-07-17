# Flappy Kiro — Player Personas

---

## Persona 1: Casey — The Casual Desktop Gamer

| Attribute | Detail |
|-----------|--------|
| **Age** | 24 |
| **Device** | Laptop / desktop, modern browser (Chrome or Firefox) |
| **Input** | Keyboard (Spacebar) |
| **Context** | Taking a short break at work or home; plays in short bursts of 2–5 minutes |
| **Technical fluency** | Moderate — comfortable installing nothing, expects instant play |

### Goals
- Jump into the game immediately without tutorials or sign-ups
- Beat their own high score with each session
- Have a satisfying, snappy "one more go" loop

### Frustrations
- Games that require setup, downloads, or loading waits
- Unresponsive controls or noticeable input lag
- Losing progress or high scores on browser refresh

### Accessibility Needs
- None beyond standard browser support

### Primary Stories
- US-01 (Splash Screen), US-02 (Start Game), US-03 (Ghosty Flap — Spacebar), US-05 (Obstacle Scrolling), US-06 (Scoring), US-07 (Collision + Game Over), US-08 (High Score), US-09 (Restart)

---

## Persona 2: Morgan — The Mobile Player

| Attribute | Detail |
|-----------|--------|
| **Age** | 19 |
| **Device** | Smartphone (375px–430px viewport), Safari or Chrome mobile |
| **Input** | Touch tap |
| **Context** | Commuting, waiting, or killing time; plays with one thumb |
| **Technical fluency** | High mobile fluency; expects native-like responsiveness |

### Goals
- Play comfortably on a small screen without zooming or scrolling
- Tap anywhere to flap — no small hit targets to miss
- Same satisfying loop as desktop, adapted to touch

### Frustrations
- Game canvas too small or overflowing the screen
- Tap target too precise — accidental misses
- Audio that auto-plays without interaction on iOS

### Accessibility Needs
- Touch target size: comfortable full-screen tap zone (not a small button)
- Canvas scales to fill viewport correctly

### Primary Stories
- US-01 (Splash Screen), US-02 (Start Game), US-04 (Ghosty Flap — Tap), US-05 (Obstacle Scrolling), US-06 (Scoring), US-07 (Collision + Game Over), US-08 (High Score), US-09 (Restart), US-12 (Responsive Canvas)

---

## Persona 3: Alex — The Accessibility-Focused Player

| Attribute | Detail |
|-----------|--------|
| **Age** | 31 |
| **Device** | Desktop, uses keyboard navigation; occasionally uses a screen reader |
| **Input** | Keyboard only (Spacebar, Tab, Enter); no mouse |
| **Context** | Uses assistive technology; plays games that declare keyboard accessibility |
| **Technical fluency** | High — knows what WCAG compliance means |

### Goals
- Start, play, and restart the game using only the keyboard
- Read score and game state clearly (sufficient contrast, no colour-only information)
- Have the page title and canvas described meaningfully by a screen reader

### Frustrations
- Interactive elements only reachable by mouse
- Low-contrast text on dark backgrounds
- Canvas elements with no accessible label or fallback

### Accessibility Needs
- WCAG 2.1 AA contrast on all text (4.5:1 minimum)
- All interactive actions keyboard-accessible (Spacebar to flap/start/restart)
- Meaningful `<title>` element and `<canvas>` fallback text for screen readers
- No rapid flashing that could trigger photosensitive seizures

### Primary Stories
- US-01 (Splash Screen), US-02 (Start Game), US-03 (Ghosty Flap — Spacebar), US-07 (Collision + Game Over), US-09 (Restart), US-10 (WCAG Contrast), US-11 (Keyboard Accessibility), US-13 (Screen Reader Fallback)

---

## Persona–Story Index

| Story ID | Title | Casey | Morgan | Alex |
|----------|-------|-------|--------|------|
| US-01 | Splash Screen | ✓ | ✓ | ✓ |
| US-02 | Start Game | ✓ | ✓ | ✓ |
| US-03 | Flap — Spacebar | ✓ | | ✓ |
| US-04 | Flap — Tap | | ✓ | |
| US-05 | Obstacle Scrolling | ✓ | ✓ | |
| US-06 | Scoring | ✓ | ✓ | |
| US-07 | Collision & Game Over | ✓ | ✓ | ✓ |
| US-08 | High Score Persistence | ✓ | ✓ | |
| US-09 | Restart | ✓ | ✓ | ✓ |
| US-10 | WCAG Contrast | | | ✓ |
| US-11 | Keyboard Accessibility | | | ✓ |
| US-12 | Responsive Canvas | | ✓ | |
| US-13 | Screen Reader Fallback | | | ✓ |
| US-14 | Audio Feedback | ✓ | ✓ | |
| US-15 | Audio Graceful Degradation | ✓ | ✓ | ✓ |
