# Execution Plan — Flappy Kiro

## Detailed Analysis Summary

### Change Impact Assessment
- **User-facing changes**: Yes — brand new game application, all user interactions designed from scratch
- **Structural changes**: Yes — greenfield project, full module structure to be created
- **Data model changes**: Yes — game state model, physics model, score model all new
- **API changes**: N/A — no external APIs; localStorage is the only persistence interface
- **NFR impact**: Yes — 60fps performance, WCAG 2.1 AA accessibility, security headers, PBT test coverage

### Risk Assessment
- **Risk Level**: Low–Medium
- **Rollback Complexity**: Easy (greenfield, no production system to protect)
- **Testing Complexity**: Moderate (game loop physics, collision detection, PBT, WCAG compliance)

---

## Workflow Visualization

```mermaid
flowchart TD
    Start(["User Request"])

    subgraph INCEPTION["🔵 INCEPTION PHASE"]
        WD["Workspace Detection\nCOMPLETED"]
        RE["Reverse Engineering\nSKIPPED - Greenfield"]
        RA["Requirements Analysis\nCOMPLETED"]
        US["User Stories\nCOMPLETED"]
        WP["Workflow Planning\nCOMPLETED"]
        AD["Application Design\nEXECUTE"]
        UG["Units Generation\nEXECUTE"]
    end

    subgraph CONSTRUCTION["🟢 CONSTRUCTION PHASE"]
        FD["Functional Design\nEXECUTE per unit"]
        NFRA["NFR Requirements\nEXECUTE per unit"]
        NFRD["NFR Design\nEXECUTE per unit"]
        ID["Infrastructure Design\nSKIPPED - No cloud infra"]
        CG["Code Generation\nEXECUTE per unit"]
        BT["Build and Test\nEXECUTE"]
    end

    subgraph OPERATIONS["🟡 OPERATIONS PHASE"]
        OPS["Operations\nPLACEHOLDER"]
    end

    Start --> WD
    WD --> RA
    RE -.->|skipped| RA
    RA --> US
    US -.->|skipped| WP
    WP --> AD
    AD --> UG
    UG --> FD
    FD --> NFRA
    NFRA --> NFRD
    NFRD --> ID
    ID -.->|skipped| CG
    CG -->|next unit| FD
    CG --> BT
    BT -.-> OPS
    BT --> End(["Complete"])

    style WD fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style RA fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style US fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style WP fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style AD fill:#FFA726,stroke:#E65100,stroke-width:3px,stroke-dasharray: 5 5,color:#000
    style UG fill:#FFA726,stroke:#E65100,stroke-width:3px,stroke-dasharray: 5 5,color:#000
    style FD fill:#FFA726,stroke:#E65100,stroke-width:3px,stroke-dasharray: 5 5,color:#000
    style NFRA fill:#FFA726,stroke:#E65100,stroke-width:3px,stroke-dasharray: 5 5,color:#000
    style NFRD fill:#FFA726,stroke:#E65100,stroke-width:3px,stroke-dasharray: 5 5,color:#000
    style CG fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style BT fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style RE fill:#BDBDBD,stroke:#424242,stroke-width:2px,stroke-dasharray: 5 5,color:#000
    style ID fill:#BDBDBD,stroke:#424242,stroke-width:2px,stroke-dasharray: 5 5,color:#000
    style OPS fill:#BDBDBD,stroke:#424242,stroke-width:2px,stroke-dasharray: 5 5,color:#000
    style Start fill:#CE93D8,stroke:#6A1B9A,stroke-width:3px,color:#000
    style End fill:#CE93D8,stroke:#6A1B9A,stroke-width:3px,color:#000
    style INCEPTION fill:#BBDEFB,stroke:#1565C0,stroke-width:3px,color:#000
    style CONSTRUCTION fill:#C8E6C9,stroke:#2E7D32,stroke-width:3px,color:#000
    style OPERATIONS fill:#FFF59D,stroke:#F57F17,stroke-width:3px,color:#000

    linkStyle default stroke:#333,stroke-width:2px
```

### Text Alternative (Workflow Stages)

```
INCEPTION PHASE
  [x] Workspace Detection        — COMPLETED
  [-] Reverse Engineering        — SKIPPED (greenfield)
  [x] Requirements Analysis      — COMPLETED
  [x] User Stories               — COMPLETED (15 stories, 3 personas)
  [x] Workflow Planning          — COMPLETED
  [ ] Application Design         — EXECUTE
  [ ] Units Generation           — EXECUTE

CONSTRUCTION PHASE (per-unit loop)
  [ ] Functional Design          — EXECUTE (per unit)
  [ ] NFR Requirements           — EXECUTE (per unit)
  [ ] NFR Design                 — EXECUTE (per unit)
  [-] Infrastructure Design      — SKIPPED (no cloud infra, pure static game)
  [ ] Code Generation            — EXECUTE (per unit)
  [ ] Build and Test             — EXECUTE

OPERATIONS PHASE
  [-] Operations                 — PLACEHOLDER
```

---

## Phases to Execute

### 🔵 INCEPTION PHASE

- [x] Workspace Detection — **COMPLETED**
- [-] Reverse Engineering — **SKIPPED** (greenfield project, no existing codebase)
- [x] Requirements Analysis — **COMPLETED**
- [x] User Stories — **COMPLETED** (15 stories across 7 epics, 3 personas — added per user request)
- [x] Workflow Planning — **COMPLETED**
- [ ] Application Design — **EXECUTE**
  - *Rationale*: New project with multiple distinct modules (game loop, physics engine, renderer, audio manager, score manager, state machine). Component boundaries and responsibility allocation need explicit design before code generation to avoid tangled modules.
- [ ] Units Generation — **EXECUTE**
  - *Rationale*: The application naturally decomposes into separable units of work. Explicitly defining units ensures each can be designed, coded, and tested independently before integration.

### 🟢 CONSTRUCTION PHASE (per-unit loop)

- [ ] Functional Design — **EXECUTE** (per unit)
  - *Rationale*: Physics model, collision detection, game state machine, and score management all contain non-trivial business logic and invariants. Explicit functional design also enables PBT property identification (PBT-01 requirement).
- [ ] NFR Requirements — **EXECUTE** (per unit)
  - *Rationale*: Performance (60fps canvas loop), accessibility (WCAG 2.1 AA), security (CSP headers, SRI, supply chain), and PBT framework selection are all NFRs that need assessment and tech stack decisions per unit.
- [ ] NFR Design — **EXECUTE** (per unit)
  - *Rationale*: NFR patterns need to be incorporated into design: requestAnimationFrame loop, graceful audio degradation, localStorage error handling, CSP configuration, SRI for Google Fonts.
- [-] Infrastructure Design — **SKIPPED**
  - *Rationale*: Pure static client-side browser game. No cloud resources, no servers, no databases, no load balancers, no CDN configuration required within scope. Static file hosting is out of scope for this project.
- [ ] Code Generation — **EXECUTE** (per unit, ALWAYS)
  - *Rationale*: Implementation planning and code generation for all units.
- [ ] Build and Test — **EXECUTE** (ALWAYS)
  - *Rationale*: Build, test, and verification stage with Vite build, Vitest unit tests, fast-check PBT, and WCAG audit.

### 🟡 OPERATIONS PHASE

- [-] Operations — **PLACEHOLDER** (future deployment and monitoring workflows)

---

## Proposed Unit Decomposition (for Units Generation stage)

The following units are proposed — exact decomposition to be finalised during the Units Generation stage:

| Unit | Description |
|------|-------------|
| **Unit 1: Project Scaffold** | Vite project setup, package.json with pinned deps, directory structure, asset integration, security headers config |
| **Unit 2: Game Engine Core** | Game loop (requestAnimationFrame), state machine (idle/playing/game-over), canvas setup, input handling (keyboard + touch) |
| **Unit 3: Physics and Entities** | Ghosty physics (gravity, velocity, flap), wall spawning and scrolling, gap randomisation, bounding-box collision detection |
| **Unit 4: Rendering** | Canvas renderer, Pac-Man arcade visual theme, sprite rendering, wall rendering, parallax background, UI overlays (score, game over, splash) |
| **Unit 5: Audio and Score** | Audio manager (jump.wav, game_over.wav) with graceful degradation, score tracking, localStorage high-score persistence |

---

## Estimated Timeline

- **Total Stages**: 10 stages to execute (Application Design, Units Generation, then 5× Functional Design + NFR Requirements + NFR Design + Code Generation per unit, then Build and Test)
- **Stages Skipped**: 4 (Reverse Engineering, User Stories, Infrastructure Design, Operations)

---

## Success Criteria

- **Primary Goal**: Playable Flappy Kiro browser game meeting all requirements
- **Key Deliverables**: Complete Vite-built game with source, tests, and build instructions
- **Quality Gates**:
  - `npm run build` succeeds with no errors
  - Vitest passes (unit + integration tests)
  - fast-check PBT passes for physics invariants, collision, localStorage round-trip, state machine
  - WCAG 2.1 AA contrast ratios verified (4.5:1 minimum)
  - All dependencies pinned to exact versions with lock file
  - HTTP security headers configured (CSP, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy)
  - SRI hashes present on any CDN-loaded resources (Google Fonts)
  - Audio and localStorage failures handled gracefully (no crashes)
