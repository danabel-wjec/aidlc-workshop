# UNIT-02: Game Engine Core — NFR Design Patterns

## Delta Time Cap Pattern (Performance — BR-07)
```typescript
private tick(timestamp: DOMHighResTimeStamp): void {
  const rawDelta = (timestamp - this.lastTimestamp) / 1000
  const deltaTime = Math.min(rawDelta, 0.05) // cap at 50ms
  this.lastTimestamp = timestamp
  // ...
}
```

## Fail-Safe Game Loop Pattern (RESILIENCY-10 / SECURITY-15)
```typescript
private tick(timestamp: DOMHighResTimeStamp): void {
  try {
    const deltaTime = Math.min((timestamp - this.lastTimestamp) / 1000, 0.05)
    this.lastTimestamp = timestamp
    if (this.state.getState() === 'PLAYING') {
      this.update(deltaTime)
    }
    this.render()
  } catch (err) {
    console.error('[GameLoop] Frame error:', err)
    // Do not cancel the loop — continue rendering on next frame
  }
  this.frameId = requestAnimationFrame(this.tick.bind(this))
}
```

## Silent-Fail State Transition Pattern (BR-13)
Valid transitions are defined in a lookup table. Any request not in the table is ignored:
```typescript
private static readonly VALID_TRANSITIONS: Record<GameState, GameState | null> = {
  SPLASH: 'PLAYING',
  PLAYING: 'GAME_OVER',
  GAME_OVER: 'PLAYING',
}

transitionTo(next: GameState): void {
  if (GameStateManager.VALID_TRANSITIONS[this.currentState] !== next) return // silent fail
  const prev = this.currentState
  this.currentState = next
  this.listeners.forEach(fn => fn(next, prev))
}
```

## Listener Unsubscribe Pattern (Memory Safety)
```typescript
onStateChange(listener: StateChangeListener): () => void {
  this.listeners.push(listener)
  return () => {
    this.listeners = this.listeners.filter(l => l !== listener)
  }
}
```

## Dependency Injection for Testability
InputHandler accepts the canvas element as a constructor parameter — allowing tests to pass a mock/jsdom canvas without needing the full DOM.
