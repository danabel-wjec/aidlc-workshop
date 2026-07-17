# Story Generation Plan — Flappy Kiro

## Context
Requirements document is complete. This plan uses the requirements as the primary input for story generation.

---

## Planning Questions

Please answer each question by filling in your choice after the `[Answer]:` tag.

---

### Question 1: Story Breakdown Approach
How should the user stories be organised?

A) User Journey-Based — stories follow the player's end-to-end flow (launch → splash → play → game over → replay)

B) Feature-Based — stories grouped by game feature (Ghosty controls, obstacles, scoring, audio, accessibility)

C) Hybrid — top-level epics per game screen/state, with feature-level stories within each epic

D) Other (please describe after [Answer]: tag below)

[Answer]: C

---

### Question 2: Story Granularity
How fine-grained should individual stories be?

A) Coarse — one story per major feature (e.g., "As a player, I can navigate Ghosty through obstacles")

B) Medium — one story per distinct user interaction or screen state (e.g., separate stories for flapping, scoring, game over)

C) Fine — one story per atomic behaviour (e.g., separate stories for spacebar flap vs tap flap, gap randomisation, high score update)

D) Other (please describe after [Answer]: tag below)

[Answer]: BA

---

### Question 3: Acceptance Criteria Format
What format should acceptance criteria use?

A) Given/When/Then (Gherkin-style BDD format)

B) Bulleted checklist of verifiable conditions

C) Both — Given/When/Then for main scenarios, checklist for edge cases and NFRs

D) Other (please describe after [Answer]: tag below)

[Answer]: 

---

### Question 4: Persona Scope
Which player personas should be defined?

A) Single persona — the casual gamer playing on desktop

B) Two personas — casual desktop player + mobile touch player

C) Three personas — casual desktop player + mobile touch player + accessibility-focused player (keyboard-only / screen reader user)

D) Other (please describe after [Answer]: tag below)

[Answer]: C

---

## Generation Steps

The following steps will be executed after plan approval:

- [x] Step 1: Define personas in `aidlc-docs/inception/user-stories/personas.md`
  - [x] Create persona profiles based on approved persona scope
  - [x] Include: name, description, goals, frustrations, device/context, accessibility needs
  - [x] Map each persona to the stories they are the primary actor of

- [x] Step 2: Identify epics / story groupings
  - [x] Derive groupings from the approved breakdown approach and requirements
  - [x] Define epic titles and brief descriptions

- [x] Step 3: Generate user stories in `aidlc-docs/inception/user-stories/stories.md`
  - [x] Write each story in format: "As a [persona], I want to [goal] so that [benefit]"
  - [x] Apply INVEST criteria to each story (Independent, Negotiable, Valuable, Estimable, Small, Testable)
  - [x] Write acceptance criteria in approved format
  - [x] Cover all functional requirements: FR-01 through FR-09
  - [x] Cover accessibility NFR-02 (WCAG 2.1 AA) as dedicated accessibility stories
  - [x] Cover audio (FR-07), mobile support (NFR-04), high score persistence (FR-05, FR-06)
  - [x] Include edge cases: collision at top boundary, simultaneous flap + collision, localStorage unavailable

- [x] Step 4: Map personas to stories
  - [x] Add persona reference to each story header
  - [x] Update personas.md with a story index per persona

- [x] Step 5: Validate stories against requirements
  - [x] Confirm each FR and relevant NFR has at least one covering story
  - [x] Confirm no orphan stories (each maps to a requirement)
  - [x] Verify INVEST compliance for all stories
