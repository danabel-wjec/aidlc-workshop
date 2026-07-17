# Flappy Kiro — User Stories

**Format**: Hybrid — top-level epics per game screen/state, feature stories within each epic  
**Granularity**: Medium/Adaptive — one story per distinct interaction, merged only when too small to stand alone  
**Acceptance Criteria**: Given/When/Then (Gherkin BDD)  
**INVEST**: All stories are Independent, Negotiable, Valuable, Estimable, Small, Testable  
**Requirements coverage**: FR-01 through FR-09, NFR-02 (WCAG 2.1 AA), NFR-04 (mobile)

---

## Epic 1: Splash Screen

*Covers the pre-game state when the application first loads.*  
*Requirements: FR-01, FR-02 (partial)*

---

### US-01 — Splash Screen Display
**Persona**: Casey, Morgan, Alex  
**Story**: As a player, I want to see a title screen when I open the game so that I know what game I am playing and how to start.

**Acceptance Criteria**:

*Scenario 1: Title screen shown on load*
```gherkin
Given I navigate to the Flappy Kiro URL
When the page finishes loading
Then I see a splash screen with the title "Flappy Kiro"
And I see an instruction prompt telling me to press Spacebar or tap to begin
And no gameplay has started yet
```

*Scenario 2: Visual style*
```gherkin
Given the splash screen is displayed
Then the background is black
And the title text uses a pixelated retro arcade font
And all text meets WCAG 2.1 AA contrast ratio (minimum 4.5:1 against the black background)
```

---

### US-02 — Start Game from Splash Screen
**Persona**: Casey, Morgan, Alex  
**Story**: As a player, I want to start the game by pressing Spacebar or tapping the screen so that I can begin playing immediately without using a mouse or navigating menus.

**Acceptance Criteria**:

*Scenario 1: Start via Spacebar*
```gherkin
Given the splash screen is displayed
When I press the Spacebar key
Then the game transitions to the active gameplay state
And Ghosty appears on screen and begins descending under gravity
And wall obstacles begin scrolling from right to left
```

*Scenario 2: Start via tap or click*
```gherkin
Given the splash screen is displayed
When I tap or click anywhere on the screen
Then the game transitions to the active gameplay state
And Ghosty appears on screen and begins descending under gravity
And wall obstacles begin scrolling from right to left
```

*Scenario 3: No premature start*
```gherkin
Given the splash screen is displayed
When no input has been given
Then Ghosty does not move
And no wall obstacles are visible or scrolling
```

---

## Epic 2: Gameplay — Ghosty Controls

*Covers the core player input mechanic during active gameplay.*  
*Requirements: FR-02, FR-03 (partial)*

---

### US-03 — Flap via Spacebar
**Persona**: Casey, Alex  
**Story**: As a desktop player, I want Ghosty to ascend when I press Spacebar so that I can control the character using only the keyboard.

**Acceptance Criteria**:

*Scenario 1: Spacebar causes upward movement*
```gherkin
Given the game is in the active gameplay state
And Ghosty is descending under gravity
When I press the Spacebar key
Then Ghosty immediately moves upward with a visible flap motion
And the jump sound (jump.wav) plays
```

*Scenario 2: Gravity resumes after flap*
```gherkin
Given I have just pressed Spacebar and Ghosty ascended
When no further input is given
Then Ghosty resumes descending under gravity
```

*Scenario 3: Rapid flapping*
```gherkin
Given the game is in the active gameplay state
When I press Spacebar multiple times in quick succession
Then Ghosty ascends with each press
And the jump sound plays with each press
```

---

### US-04 — Flap via Tap or Click
**Persona**: Morgan  
**Story**: As a mobile player, I want Ghosty to ascend when I tap the screen so that I can play comfortably on a touch device with one thumb.

**Acceptance Criteria**:

*Scenario 1: Tap causes upward movement*
```gherkin
Given the game is in the active gameplay state
And I am on a touch-enabled device
When I tap anywhere on the game canvas
Then Ghosty immediately moves upward with a visible flap motion
And the jump sound (jump.wav) plays
```

*Scenario 2: Click also works on desktop*
```gherkin
Given the game is in the active gameplay state
When I click anywhere on the game canvas with a mouse
Then Ghosty immediately moves upward
And the jump sound plays
```

---

## Epic 3: Gameplay — Obstacles

*Covers wall generation, scrolling, and gap mechanics during active gameplay.*  
*Requirements: FR-03, FR-08, FR-09*

---

### US-05 — Wall Obstacles Scroll and Present Random Gaps
**Persona**: Casey, Morgan  
**Story**: As a player, I want wall pairs to scroll towards me with gaps at varying heights so that each run feels different and requires active navigation.

**Acceptance Criteria**:

*Scenario 1: Walls spawn and scroll*
```gherkin
Given the game is in the active gameplay state
When the game loop is running
Then wall pairs (one upper, one lower) appear from the right edge of the canvas
And they scroll continuously towards the left at a constant speed
And new wall pairs spawn at regular horizontal intervals
```

*Scenario 2: Gap at random height*
```gherkin
Given a new wall pair is spawned
Then the gap between the upper and lower wall is placed at a random vertical position
And the gap size is consistent (same fixed height) for every wall pair
And the gap is always fully within the visible canvas area (never off-screen)
```

*Scenario 3: Constant difficulty*
```gherkin
Given the player has passed 10 or more wall pairs
Then the scroll speed has not changed
And the gap size has not changed
```

---

## Epic 4: Gameplay — Scoring

*Covers score increment and display during active gameplay.*  
*Requirements: FR-05*

---

### US-06 — Score Increments per Wall Pair Passed
**Persona**: Casey, Morgan  
**Story**: As a player, I want my score to increase by one each time I pass through a wall gap so that I can measure my progress during the run.

**Acceptance Criteria**:

*Scenario 1: Score increments on successful pass*
```gherkin
Given the game is in the active gameplay state
And Ghosty is approaching a wall pair
When Ghosty passes fully through the gap without collision
Then the score increases by exactly 1
And the updated score is displayed in the bottom-right corner of the canvas
```

*Scenario 2: Score does not increment on collision*
```gherkin
Given Ghosty collides with a wall before fully passing through
Then the score does not increment for that wall pair
And the game over state is triggered
```

*Scenario 3: Score display styling*
```gherkin
Given the game is in the active gameplay state
Then the score is visible at the bottom-right of the canvas at all times
And the score uses the retro arcade font
And the score text meets WCAG 2.1 AA contrast ratio against the background
```

---

## Epic 5: Collision and Game Over

*Covers collision detection, game-over transition, and the game over screen.*  
*Requirements: FR-04, FR-06, FR-07*

---

### US-07 — Collision Ends the Game
**Persona**: Casey, Morgan, Alex  
**Story**: As a player, I want the game to end immediately when Ghosty hits a wall or the ground so that I have a clear and fair consequence for failed navigation.

**Acceptance Criteria**:

*Scenario 1: Collision with wall*
```gherkin
Given the game is in the active gameplay state
When Ghosty's bounding box overlaps with any part of a wall obstacle
Then gameplay stops immediately
And the game over sound (game_over.wav) plays
And the Game Over screen is displayed
```

*Scenario 2: Collision with ground*
```gherkin
Given the game is in the active gameplay state
When Ghosty reaches or crosses the bottom boundary of the canvas
Then gameplay stops immediately
And the game over sound plays
And the Game Over screen is displayed
```

*Scenario 3: Collision with top boundary*
```gherkin
Given the game is in the active gameplay state
When Ghosty reaches or crosses the top boundary of the canvas
Then gameplay stops immediately
And the game over sound plays
And the Game Over screen is displayed
```

---

### US-08 — High Score Persisted and Shown on Game Over Screen
**Persona**: Casey, Morgan  
**Story**: As a player, I want to see my all-time high score on the Game Over screen so that I am motivated to improve across multiple sessions.

**Acceptance Criteria**:

*Scenario 1: High score shown on game over*
```gherkin
Given the game over state is active
Then the Game Over screen displays the player's final score for the current run
And it also displays the all-time high score
And if the current run score exceeds the previous high score, the high score is updated to the new value
```

*Scenario 2: High score persists across sessions*
```gherkin
Given I achieved a high score of 7 in a previous browser session
When I open the game in a new browser session
And I play a run and reach the Game Over screen
Then the displayed high score is at least 7
```

*Scenario 3: First ever run*
```gherkin
Given no high score is stored in localStorage
When I complete my first run
Then the high score displayed equals my current run score
```

---

### US-09 — Restart from Game Over Screen
**Persona**: Casey, Morgan, Alex  
**Story**: As a player, I want to restart the game immediately from the Game Over screen so that I can try again quickly without navigating away.

**Acceptance Criteria**:

*Scenario 1: Restart via Spacebar*
```gherkin
Given the Game Over screen is displayed
When I press the Spacebar key
Then the game resets to the initial gameplay state
And the score resets to 0
And Ghosty returns to its starting position
And new wall obstacles begin scrolling
```

*Scenario 2: Restart via tap or click*
```gherkin
Given the Game Over screen is displayed
When I tap or click the "Play Again" button or anywhere on the screen
Then the game resets to the initial gameplay state
And the score resets to 0
```

*Scenario 3: High score is not reset on restart*
```gherkin
Given the Game Over screen is displayed
And the all-time high score is 5
When I restart and play a new run
Then the high score of 5 is still shown on the next Game Over screen (unless beaten)
```

---

## Epic 6: Audio

*Covers sound effects during gameplay.*  
*Requirements: FR-07*

---

### US-14 — Audio Feedback on Flap and Game Over
**Persona**: Casey, Morgan  
**Story**: As a player, I want to hear sound effects when Ghosty flaps and when the game ends so that the game feels responsive and satisfying.

**Acceptance Criteria**:

*Scenario 1: Flap sound*
```gherkin
Given the game is in the active gameplay state
When I press Spacebar or tap the screen to flap
Then the jump sound (jump.wav) plays within 100ms of the input
```

*Scenario 2: Game over sound*
```gherkin
Given Ghosty has collided with an obstacle or boundary
When the game transitions to the Game Over state
Then the game over sound (game_over.wav) plays once
```

---

### US-15 — Audio Failure Does Not Break Gameplay
**Persona**: Casey, Morgan, Alex  
**Story**: As a player, I want the game to continue functioning even if audio fails to load or play so that a browser restriction or missing file does not prevent me from playing.

**Acceptance Criteria**:

*Scenario 1: Audio load failure*
```gherkin
Given the browser blocks audio or the audio file fails to load
When I start a game session
Then the game launches and plays normally
And no error message or crash is presented to the player
And gameplay proceeds silently
```

*Scenario 2: Audio play failure mid-game*
```gherkin
Given audio was initially available
When a runtime error occurs while attempting to play a sound
Then the error is caught silently
And the game continues without interruption
```

---

## Epic 7: Accessibility

*Covers WCAG 2.1 AA compliance and keyboard/screen-reader accessibility.*  
*Requirements: NFR-02*

---

### US-10 — Text Contrast Meets WCAG 2.1 AA
**Persona**: Alex  
**Story**: As an accessibility-focused player, I want all game text to have sufficient contrast against the background so that I can read the score, title, and game over message clearly.

**Acceptance Criteria**:

*Scenario 1: Contrast ratio compliance*
```gherkin
Given the game is in any state (splash, gameplay, game over)
Then all text elements (title, score, high score, game over message, instructions) have a contrast ratio of at least 4.5:1 against their background colour
And no information is conveyed by colour alone
```

---

### US-11 — Full Keyboard Accessibility
**Persona**: Alex  
**Story**: As a keyboard-only player, I want to start, play, and restart the game using only the Spacebar so that I never need a mouse or touch input.

**Acceptance Criteria**:

*Scenario 1: Keyboard-only full journey*
```gherkin
Given I am using only a keyboard (no mouse, no touch)
When I press Spacebar on the splash screen
Then the game starts
And pressing Spacebar during gameplay causes Ghosty to flap
And pressing Spacebar on the Game Over screen restarts the game
```

---

### US-12 — Responsive Canvas Scales to Viewport
**Persona**: Morgan  
**Story**: As a mobile player, I want the game canvas to fill my screen correctly so that I can play without horizontal scrolling or a tiny unplayable canvas.

**Acceptance Criteria**:

*Scenario 1: Mobile viewport rendering*
```gherkin
Given I open the game on a device with a 375px wide viewport
Then the game canvas is visible and fills the available screen area
And no horizontal scrollbar is present
And all UI elements (score, title, game over text) are readable without zooming
```

*Scenario 2: Desktop viewport rendering*
```gherkin
Given I open the game on a desktop with a 1280px wide viewport
Then the game canvas renders at its intended size or scales to fill the available area
And the aspect ratio is preserved
```

---

### US-13 — Screen Reader Accessible Page Structure
**Persona**: Alex  
**Story**: As a screen reader user, I want the page to have a meaningful title and canvas fallback text so that my assistive technology describes what the page contains.

**Acceptance Criteria**:

*Scenario 1: Page title*
```gherkin
Given I navigate to the Flappy Kiro page
Then the browser tab and screen reader announce the page title as "Flappy Kiro" (or similar descriptive title)
```

*Scenario 2: Canvas fallback content*
```gherkin
Given I am using a screen reader that cannot interpret HTML canvas content
Then the canvas element contains fallback text describing the game (e.g., "Flappy Kiro — an arcade game. Use Spacebar to play.")
```

---

## Requirements Coverage Matrix

| Requirement | Covered By |
|-------------|-----------|
| FR-01 (Setup, Vite, browser) | US-01, US-02 |
| FR-02 (Ghosty, gravity, flap) | US-03, US-04 |
| FR-03 (Walls, gaps, scrolling) | US-05 |
| FR-04 (Collision detection) | US-07 |
| FR-05 (Scoring, display) | US-06, US-08 |
| FR-06 (Game Over screen) | US-07, US-08, US-09 |
| FR-07 (Audio) | US-14, US-15 |
| FR-08 (Casual difficulty) | US-05 |
| FR-09 (Constant difficulty) | US-05 |
| NFR-02 (WCAG 2.1 AA) | US-10, US-11, US-13 |
| NFR-04 (Mobile support) | US-04, US-12 |
