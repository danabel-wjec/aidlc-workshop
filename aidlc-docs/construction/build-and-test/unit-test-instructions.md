# Flappy Kiro — Unit Test Execution

## Run All Unit Tests
```bash
npm run test
```
Executes `vitest run` — runs all `*.test.ts` files once and exits.

## Watch Mode (Development)
```bash
npm run test:watch
```
Runs Vitest in watch mode — reruns on file change.

## Coverage Report
```bash
npm run test:coverage
```
Generates coverage report at `coverage/` (HTML + text).

## Test Files

| Test File | Unit | Tests | Coverage |
|-----------|------|-------|----------|
| `src/tests/unit-01-scaffold.test.ts` | UNIT-01 | 7 | GameConfig constraints, fast-check wiring |
| `src/tests/unit-02-game-engine-core.test.ts` | UNIT-02 | 25 | State machine, InputHandler, PBT stateful |
| `src/tests/unit-03-physics-entities.test.ts` | UNIT-03 | 29 | Physics, collision, walls, PBT invariants |
| `src/tests/unit-04-rendering.test.ts` | UNIT-04 | 6 | Renderer instantiation, all states, fallback |
| `src/tests/unit-05-audio-score.test.ts` | UNIT-05 | 15 | Audio graceful fail, ScoreManager, PBT round-trip |

## Expected Results
- **Total Tests**: 82
- **Expected Pass**: 82/82
- **Expected Failures**: 0
- **PBT Tests**: 10 (stateful + invariant + round-trip)
- **Test Framework**: Vitest 3.2.7 + fast-check 4.9.0

## Property-Based Test Details (PBT-08: Seed Reproducibility)

Vitest logs the seed on PBT failure for reproducibility. To replay a specific seed:
```typescript
fc.assert(fc.property(...), { seed: <failed-seed> })
```

fast-check shrinks failing cases automatically — the test output shows the minimal counterexample.

## Fix Failing Tests
1. Read the failure message in terminal output
2. For PBT failures: note the shrunk counterexample and seed value
3. Fix the source code
4. Rerun `npm run test` until all 82 pass
