# Flappy Kiro — Build Instructions

## Prerequisites
- **Node.js**: v18+ (LTS) or v20+
- **npm**: v9+ (bundled with Node)
- **Operating System**: macOS, Linux, or Windows
- **Disk Space**: ~150MB (node_modules)

## Build Steps

### 1. Install Dependencies
```bash
npm install
```
- Installs all exact-pinned devDependencies from package.json
- Generates `package-lock.json` (commit to version control)
- Expected: `found 0 vulnerabilities`

### 2. Type Check
```bash
npx tsc --noEmit
```
- Verifies all TypeScript compiles cleanly with `strict: true`
- Expected: no output (clean exit)

### 3. Build for Production
```bash
npm run build
```
- Runs `tsc && vite build`
- Produces `dist/` directory with:
  - `index.html` (2.5 kB)
  - `assets/index-*.js` (~12 kB, gzipped ~4 kB)
- No source maps emitted (SECURITY-09)
- Expected: `✓ built in <200ms`

### 4. Preview Production Build (Optional)
```bash
npm run preview
```
- Starts a local static server serving `dist/`
- Open http://localhost:4173 to verify the production build

## Build Artifacts
| Artifact | Location | Size |
|----------|----------|------|
| HTML entry | `dist/index.html` | ~2.5 kB |
| JS bundle | `dist/assets/index-*.js` | ~12 kB |
| Total (gzipped) | — | ~5.3 kB |

## Troubleshooting

### `esbuild` install script blocked
npm may warn about blocked install scripts for esbuild. Run:
```bash
npm install-scripts approve esbuild
npm install
```

### TypeScript errors
Ensure `typescript@5.4.5` is installed. Run `npx tsc --version` to verify.

### Vite build fails
Check Node version: `node --version` (must be 18+). Vite 6.x requires Node 18+.
