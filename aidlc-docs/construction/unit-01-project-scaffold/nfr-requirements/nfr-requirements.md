# UNIT-01: Project Scaffold — NFR Requirements

## Performance
- `npm run build` must complete in < 30 seconds on modern hardware
- Dev server must start in < 5 seconds (`npm run dev`)
- Build output in `dist/` must be a single HTML file + bundled JS + assets (no unbundled module graph in production)

## Security (SECURITY-04, SECURITY-10, SECURITY-13)
- All npm dependencies must be pinned to exact versions (no `^` or `~` ranges)
- `package-lock.json` must be committed to version control
- HTTP security headers must be configured:
  - `Content-Security-Policy`: `default-src 'self'; font-src https://fonts.gstatic.com; style-src 'self' https://fonts.googleapis.com`
  - `Strict-Transport-Security`: `max-age=31536000; includeSubDomains`
  - `X-Content-Type-Options`: `nosniff`
  - `X-Frame-Options`: `DENY`
  - `Referrer-Policy`: `strict-origin-when-cross-origin`
- Google Fonts `<link>` must include `integrity` (SRI hash) and `crossorigin="anonymous"` attributes (SECURITY-13)
- Source maps must NOT be emitted in production build (prevents internal path disclosure — SECURITY-09)

## Accessibility (NFR-02 — WCAG 2.1 AA)
- `<html lang="en">` must be set
- `<title>` must be "Flappy Kiro"
- `<meta name="viewport" content="width=device-width, initial-scale=1.0">` required for mobile
- `<canvas>` must have `id="game-canvas"` and contain fallback text: "Flappy Kiro — an arcade game. Use Spacebar or tap to play."
- `<meta name="description">` recommended for SEO/accessibility tooling

## Build and Tooling
- TypeScript strict mode enabled (`"strict": true` in tsconfig.json)
- Vitest configured as the test runner (`npm run test`)
- fast-check installed as a dev dependency for PBT (UNIT-02+ tests)
- No unused dependencies in package.json

## Browser Compatibility
- Vite build targets: `['chrome90', 'firefox88', 'safari14', 'edge90']` (last 2 major versions)
- ES2020 module output
