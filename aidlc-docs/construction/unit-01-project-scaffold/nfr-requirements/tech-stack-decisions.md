# UNIT-01: Project Scaffold — Tech Stack Decisions

| Concern | Decision | Version | Rationale |
|---------|----------|---------|-----------|
| Language | TypeScript | 5.x (exact pinned) | Type safety for game state, configs, interfaces |
| Build tool | Vite | 5.x (exact pinned) | Fast HMR, ES module bundling, aligns with requirements |
| Test runner | Vitest | 1.x (exact pinned) | Natural Vite companion, same config, fast |
| PBT framework | fast-check | 3.x (exact pinned) | Integrates with Vitest; required by PBT-09 |
| Font | Press Start 2P | Google Fonts CDN | Pac-Man arcade style; free; loaded via `<link>` with SRI |
| Package manager | npm | bundled with Node | Standard; produces package-lock.json |
| Source maps | Disabled in production | — | SECURITY-09: no internal path disclosure |
| TypeScript mode | strict: true | — | Prevents null/undefined bugs in game logic |
| Build targets | chrome90, firefox88, safari14, edge90 | — | Last 2 major versions per NFR-03 |
