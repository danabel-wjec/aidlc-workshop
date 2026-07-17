# Flappy Kiro — Requirements Clarification Questions

Please answer each question by filling in your choice (letter) after the `[Answer]:` tag.
If none of the options match, choose the last option and describe your preference.

---

## Question 1
What is the target platform / deployment environment for Flappy Kiro?

A) Browser-based (pure HTML/CSS/JavaScript, no build step — open index.html directly)

B) Browser-based (modern JS with a build tool such as Vite or Webpack)

C) Browser-based with a simple Node.js/Express dev server (no bundler)

D) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Question 2
What visual style should the game use?

A) Pixel art / retro style (8-bit look, pixelated fonts)

B) Clean flat / minimalist style (solid colours, simple shapes)

C) Match the provided ghosty.png sprite style — use it as the visual reference

D) Other (please describe after [Answer]: tag below)

[Answer]: Pac-man style

---

## Question 3
How should the background / world look?

A) Plain solid colour (e.g., sky blue)

B) Simple scrolling background (e.g., parallax clouds or stars)

C) Static themed image or gradient (no scrolling)

D) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Question 4
How should the walls (pipes / obstacles) be rendered?

A) Solid coloured rectangles (simple and clean)

B) Styled blocks that match the ghost theme (e.g., purple/dark with a glow)

C) Classic green pipe style inspired by the original Flappy Bird

D) Other (please describe after [Answer]: tag below)

[Answer]: Use a pac-man theme

---

## Question 5
Where should the score be displayed during gameplay?

A) Top-centre of the screen

B) Top-left corner

C) Top-right corner

D) Other (please describe after [Answer]: tag below)

[Answer]: Bottom-right corner

---

## Question 6
What happens after a collision (game over)?

A) Show a "Game Over" screen with the final score and a "Play Again" button, play the game_over.wav sound

B) Briefly flash the screen, show score overlay, then auto-restart after 3 seconds

C) Immediately reset and restart with no overlay

D) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 7
Should there be a start screen / splash screen before the game begins?

A) Yes — show a title screen with the game name and a prompt to press Spacebar to start

B) No — go straight into the gameplay loop on page load

C) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 8
Should the game track and display a high score (best score across sessions)?

A) Yes — persist high score using localStorage and display it on the game over screen

B) Yes — display best score for the current browser session only (no persistence)

C) No — only current run score is needed

D) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 9
What is the desired difficulty feel?

A) Casual / easy — forgiving gap size, slow speed, gentle gravity

B) Balanced — similar to the original Flappy Bird feel

C) Challenging — smaller gaps, faster speed, stronger gravity

D) Progressively harder — starts easy and speeds up over time

E) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 10
Should mobile / touch support be included (tap to flap)?

A) Yes — support both Spacebar (desktop) and tap/click (mobile)

B) No — Spacebar only (desktop browser focus)

C) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 11
Are there any accessibility requirements?

A) None required for this project

B) Basic accessibility — keyboard navigable, reasonable contrast ratios

C) Full WCAG 2.1 AA compliance

D) Other (please describe after [Answer]: tag below)

[Answer]: C

---

## Question 12: Security Extension
Should security extension rules be enforced for this project?

A) Yes — enforce all SECURITY rules as blocking constraints (recommended for production-grade applications)

B) No — skip all SECURITY rules (suitable for PoCs, prototypes, and experimental projects)

X) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 13: Resiliency Extension
Should the resiliency baseline be applied to this project?

**What this extension is.** Enabling it applies a set of **directional, design-time best practices** for building resilient systems, derived from the **AWS Well-Architected Framework (Reliability Pillar)**. It steers requirements, design, and code toward fault tolerance, high availability, observability, and recoverability.

**What this extension is NOT.** It does **not** make your workload production-ready, nor does it certify any availability target. It is a **starting point** — not a substitute for a formal AWS Well-Architected Review.

A) Yes — apply the resiliency baseline as directional best practices and design-time guidance

B) No — skip the resiliency baseline (suitable for PoCs, prototypes, and experimental projects where rapid iteration matters more than reliability)

X) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 14: Property-Based Testing Extension
Should property-based testing (PBT) rules be enforced for this project?

A) Yes — enforce all PBT rules as blocking constraints (recommended for projects with business logic, data transformations, or stateful components)

B) Partial — enforce PBT rules only for pure functions and stateful game logic (e.g., collision detection, physics calculations)

C) No — skip all PBT rules (suitable for simple UI-only projects or thin integration layers)

X) Other (please describe after [Answer]: tag below)

[Answer]: A
