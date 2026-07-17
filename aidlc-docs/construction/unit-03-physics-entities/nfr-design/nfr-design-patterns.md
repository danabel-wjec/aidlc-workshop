# UNIT-03: Physics and Entities — NFR Design Patterns

## Velocity Clamp Pattern (BR-17)
```typescript
this.ghosty.velocityY = Math.min(this.ghosty.velocityY + gravity * dt, terminalVelocity)
```
Only clamps downward — negative (upward) velocity is unconstrained by terminal velocity.

## Guard Against Bad Delta (Resiliency)
```typescript
update(deltaTime: number): void {
  if (deltaTime <= 0 || !isFinite(deltaTime)) return // guard NaN / negative
  // ...
}
```

## Inset Hitbox Pattern (BR-25)
```typescript
private getHitbox(): Rect {
  const i = this.config.ghostyHitboxInset
  return {
    x: this.ghosty.x + i,
    y: this.ghosty.y + i,
    width: this.ghosty.width - i * 2,
    height: this.ghosty.height - i * 2,
  }
}
```

## AABB Overlap (Pure Function)
```typescript
private overlaps(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.width &&
         a.x + a.width > b.x &&
         a.y < b.y + b.height &&
         a.y + a.height > b.y
}
```
Symmetric by construction — satisfies commutativity PBT property.

## Bounded Gap Generation (BR-19, BR-20)
```typescript
const gapY = Math.floor(
  Math.random() * (config.maxGapY - config.minGapY + 1) + config.minGapY
)
// Guaranteed: gapY in [minGapY, maxGapY]
// Guaranteed: gapY + gapHeight <= canvasHeight (by config constraint BR-03)
```
