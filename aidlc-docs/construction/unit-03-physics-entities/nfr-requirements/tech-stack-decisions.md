# UNIT-03: Physics and Entities — Tech Stack Decisions

| Concern | Decision | Rationale |
|---------|----------|-----------|
| Physics model | Euler integration with delta time | Simple, predictable, correct for casual game |
| Collision | AABB | Sufficient for rectangular walls; no rotated shapes |
| RNG | `Math.random()` | Adequate for gap placement; no seed needed for gameplay |
| Wall pool | Plain JS array | Simple, no allocation per frame after spawn |
| CollisionDetector | Stateless class (no constructor state) | Pure function — easiest to test and reason about |
