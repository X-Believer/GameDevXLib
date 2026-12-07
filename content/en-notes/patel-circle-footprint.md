---
title: "Why the Same Healing Circle Can Cover Either 13 or 21 Tiles"
subtitle: "Read Amit Patel's Square Circle Algorithm and use a 5×5 chessboard to verify whether the center of the square, the surface of the square, and the preview under the character's feet are consistent."
kind: "文章精读"
group: "Red Blob Games"
categories: ["design", "engine", "authors"]
sourceAuthors: ["Amit Patel"]
keywords: ["circular range", "grid map", "strategic board game", "Skill Preview", "AOE", "Intersection of circles and rectangles", "Bounding Box", "Range Check", "Red Blob Games"]
status: "原文精读"
related: ["patel-pathfinding-astar", "gdc-2015-foddy-physics"]
sources: [{"label": "Amit Patel · Circle Drawing on a Grid: Full Text and Interactive Examples", "url": "https://www.redblobgames.com/grids/circle-drawing/"}, {"label": "Microsoft DirectXMath · Determination of the Nearest Point of a Box with Sphere and Axis Alignment", "url": "https://github.com/microsoft/DirectXMath/blob/df93130cf34b844ade7edd47998ed57884369176/Inc/DirectXCollision.inl#L1311-L1346"}]
---

In a tactical grid game, a healing spell lists its radius as "two tiles." An ally stands two tiles to the right and one tile up from the caster, and the circular ground preview visibly brushes against their floor tile, yet casting the spell restores no health. Before assuming the preview art is misaligned or the targeting code has a bug, freeze that frame and ask two separate questions: does the ally's tile center lie inside the circle, or does the square tile they occupy touch the circle? [Switch these two rules on a 5×5 chessboard](/labs/grid-circle/)

Reading through Amit Patel's *Circle drawing on a grid* takes you from full-map distance filtering, bounding boxes, and row-by-row fills to outline rendering, circle center offsets, and sector checks. The healing spell scenarios and dual resolution rules below are exercises built by this archive based on that study: the tile-center rule comes directly from Patel's guide, while the tile-overlap rule adapts the 3D sphere-versus-AABB closest-point test down to a 2D grid. [Patel's Interaction](https://www.redblobgames.com/grids/circle-drawing/) · [latest implementation](https://github.com/microsoft/DirectXMath/blob/df93130cf34b844ade7edd47998ed57884369176/Inc/DirectXCollision.inl#L1311-L1346)

<span id="first-determine-two-side-grids" aria-hidden="true"></span>
## Breaking Down the Rules with Two Edge Tiles

Assume each grid cell has a width of `1`, the caster stands at the origin `(0, 0)`, and the healing area is a closed circle of radius `2`, meaning exact boundary contact counts as a hit. Consider an edge tile at `A = (2, 1)`: its center sits at a squared distance of `2^2 + 1^2 = 5` from the origin, which exceeds the squared radius of `4`, placing the tile center outside the circle. If we evaluate the entire tile footprint instead, the closest point on tile `A` to the origin is its corner at `(1.5, 0.5)`. That corner has a squared distance of `1.5^2 + 0.5^2 = 2.5`, so tile `A` qualifies under the overlap rule. By contrast, a further tile at `B = (2, 2)` has its closest corner at `(1.5, 1.5)` with a squared distance of `4.5`, missing under both rules. Placing two allies on those exact edge tiles makes the behavioral shift far easier to spot than staring at a solid block of highlighted cells.

Counting row by row from top to bottom, the tile-center rule covers `1, 3, 5, 3, 1` tiles across five rows, totaling 13 tiles. Switching to any tile-surface contact changes those row counts to `3, 5, 5, 5, 3`, totaling 21 tiles. The 8 newly included cells are simply the rotated and mirrored counterparts of tile `A`. In both cases, the continuous circular outline rendered on screen remains identical. Highlighting the exact floor tiles that will resolve before the player confirms the cast lets them see which rule the game enforces. [Interactive Board Game](/labs/grid-circle/)

<figure class="archive-figure">
  <img src="../../labs/archive-figures/circle-footprint-en.svg" width="720" height="464" loading="lazy" decoding="async" alt="The centre test selects 13 tiles. The overlap test selects 21. Tile A appears only in the overlap result.">
  <figcaption>Original diagram · The centre test selects 13 tiles. The overlap test selects 21. Tile A appears only in the overlap result.</figcaption>
</figure>

<span id="rescale-the-map-while-maintaining-the-same-question" aria-hidden="true"></span>
## Shrinking the Candidate Box Without Dropping Edge Tiles

Checking center-to-origin distance across every cell of a `128×128` map requires visiting 16,384 tiles. When the circle is centered at `(64, 64)` with a radius of `2`, restricting the search to a bounding box from `62` to `66` on both axes narrows the work to 25 candidate centers. Comparing squared distances inside that box yields the exact same 13 tiles. Patel also demonstrates computing the leftmost and rightmost valid centers per row via the Pythagorean theorem. While these steps reduce candidate checks, operations like square roots, rounding, and writing output coordinates still carry a cost, and without profiling on target hardware, fewer loop iterations alone cannot be translated into concrete frame-time savings. [Bounding Box and Clipping](https://www.redblobgames.com/grids/circle-drawing/#bounding-box) · [Fill in the blanks](https://www.redblobgames.com/grids/circle-drawing/#bounding-circle)

The candidate bounding box must obey the active hit rule. Under the tile-overlap test, a tile center can sit up to half a grid unit beyond the circle's radius and still have its edge touch the perimeter. With a radius of `2.5`, for example, the tile centered at `(3, 0)` sits three units out, yet its left edge lies at `2.5`, making it tangent to the circle. Filtering candidates with a tile-center bounding box first would discard `(3, 0)` before any exact intersection math runs. Map boundaries can also be clamped during this bounding-box step.

<span id="a-runnable-recomp" aria-hidden="true"></span>
## A Runnable Python Cross-Check

To verify both behaviors side by side, we can enumerate a `9×9` grid wide enough to hold all boundary cases. For a unit square, the shortest distance along a single axis from the circle center to the tile equals the absolute difference between their center coordinates minus half the tile width, clamped to `0.0` if negative. Whenever the circle center projects inside the tile's span on that axis, the axial distance contribution is `0.0`. This formulation handles both rules cleanly and also supports casting origins placed directly on the intersection of four tiles.

```python
def covered_tiles(origin, radius, *, touch):
    if radius < 0:
        raise ValueError("radius must be non-negative")
    ox, oy = origin
    # A cell center is a point. The cell extends half a grid unit from its center along each axis.
    half_width = 0.5 if touch else 0.0
    cells = set()
    for y in range(-4, 5):
        for x in range(-4, 5):
            dx = max(abs(x - ox) - half_width, 0.0)
            dy = max(abs(y - oy) - half_width, 0.0)
            if dx * dx + dy * dy <= radius * radius:
                cells.add((x, y))
    return cells


for origin, radius, expected in [
    ((0, 0), 2, (13, 21)),
    ((0, 0), 2.5, (21, 29)),
    ((0.5, 0.5), 2, (12, 24)),
]:
    actual = tuple(len(covered_tiles(origin, radius, touch=t)) for t in (False, True))
    assert actual == expected, (origin, radius, actual)
```

Look at the final test case in the assertions: moving only the circle center from `(0, 0)` to `(0.5, 0.5)` changes the tile-overlap footprint from 21 tiles to 24. In practice, if a targeting reticle tracks the mouse cursor continuously during aiming but snaps the circle center to a tile midpoint upon release, the spell can hit a different set of allies before and after the click. Both the preview and the final resolution should share a single origin-snapping function, verified against the three coordinate sets above.

<span id="draw-the-boundaries-for-the-player-and-then-ask-again-who-can-be-healed" aria-hidden="true"></span>
## Drawing Clear Boundaries and Testing Player Perception

On the rendering side, Patel highlights a common pitfall when drawing circle outlines: lighting only the leftmost and rightmost cells on each row leaves visible gaps near the top and bottom where horizontal steps widen. Generating the perimeter with eight-way symmetry closes those gaps, though coordinates along the cardinal axes and diagonals get emitted multiple times. Overdrawing the same pixel in an art pass is usually harmless, but gameplay code that applies healing once per returned coordinate must deduplicate the list first. Elsewhere in the guide, Patel shows how half-tile radii and shifted centers alter grid silhouettes, while the sector section distinguishes between checking only tile-center angles versus testing tile corners as well—choices that all reshape how players read area indicators. [Contour and Duplicate Coordinates](https://www.redblobgames.com/grids/circle-drawing/#outline) · [Center of Circle and Half-Grid](https://www.redblobgames.com/grids/circle-drawing/#aesthetics) · [Sector Angle Testing](https://www.redblobgames.com/grids/circle-drawing/#sector)

To test both code behavior and player comprehension, you can set up a white-box level in Unreal Engine (UE) containing only the caster and teammates `A` and `B`. In the first pass, display only the circular arc and ask playtesters to predict who will receive healing and why. In the second pass, illuminate the actual resolving tiles, rotate the target positions, and ask again while logging any mismatch between player predictions and the resolved target set. The tile counts in this note come from discrete geometric verification, leaving the white-box playtest for developers to validate inside their own builds.
