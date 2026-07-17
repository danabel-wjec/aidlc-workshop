# UNIT-01: Project Scaffold — Logical Components

## Components in UNIT-01

| Component | Type | Purpose |
|-----------|------|---------|
| `vite.config.ts` | Build config | Vite build and dev server settings including security headers |
| `tsconfig.json` | Compiler config | TypeScript strict mode, module resolution |
| `index.html` | HTML shell | Canvas element, Google Fonts SRI link, accessibility meta |
| `src/config/game.config.ts` | Config module | All game constants — single source of truth |
| `src/types/index.ts` | Type module | Shared TypeScript interfaces and type aliases |
| `package.json` | Package manifest | Exact-pinned dependencies, npm scripts |

## No Infrastructure Components
UNIT-01 is entirely local build tooling — no queues, caches, circuit breakers, or external services.
