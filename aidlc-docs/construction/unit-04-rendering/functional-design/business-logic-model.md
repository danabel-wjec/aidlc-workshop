# UNIT-04: Rendering — Business Logic Model

## Overview
The Renderer is a single class responsible for all Canvas 2D drawing. It reads state from other components (never mutates) and produces visual output. No business logic — purely presentation.

## Rendering by Game State

### SPLASH State
- Clear canvas to black
- Draw scrolling parallax background (dim dots)
- Draw "FLAPPY KIRO" title centred horizontally, upper third of canvas
- Draw "Press SPACE or Tap to Start" instruction below title
- All text in retro arcade font (Press Start 2P), white/yellow

### PLAYING State
- Clear canvas to black
- Draw scrolling parallax background
- Draw all active wall pairs (ghost-house barrier style)
- Draw Ghosty sprite at current position
- Draw score in bottom-right corner (yellow, arcade font)

### GAME_OVER State
- Clear canvas to black
- Draw scrolling parallax background (frozen offset)
- Draw "GAME OVER" title centred
- Draw "Score: X" and "Best: Y" centred below
- Draw "Press SPACE or Tap to Restart" instruction
- All text in retro arcade font

## Visual Specifications

### Parallax Background
- Array of `parallaxDotCount` dots at random positions (seeded once on init)
- Each dot is a small circle (2-4px radius) in `colourParallaxDot`
- Dots scroll leftward at `parallaxSpeed`; wrap when off-screen
- Creates subtle depth effect on the black background

### Walls (Ghost-House Barrier)
- Fill: `colourWallFill` (#1a0d2e — dark purple)
- Border: `colourWallAccent` (#9b59ff — neon purple) — 3px stroke on all edges
- Upper wall: full width from y=0 to y=wall.gapY
- Lower wall: full width from y=wall.gapY+wall.gapHeight to canvas bottom

### Ghosty Sprite
- Loaded from `assets/ghosty.png` as HTMLImageElement
- Drawn at (ghosty.x, ghosty.y) with (ghostyWidth, ghostyHeight)
- If sprite fails to load: draw a white filled circle as fallback

### Score Display
- Font: `scoreFontSize`px "Press Start 2P"
- Colour: `colourScore` (yellow)
- Position: bottom-right, offset 16px from edges
- Text-align: right

### Responsive Canvas
- Canvas CSS scales via max-width/max-height (already in index.html CSS)
- Internal resolution stays 480×640 (crisp pixel rendering)
- No JS resizing — CSS handles viewport scaling (US-12)

## Testable Properties (PBT-01)
None — Renderer has no testable invariants (pure visual output). Correctness is validated by visual inspection and WCAG contrast verification in Build and Test stage.
