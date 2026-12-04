---
title: "How can the same healing circle cover either 13 or 21 tiles?"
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

In the battle chess, the radius of the healing circle is marked as "two squares". The teammate stands two squares to the right, and the arc touches his floor. However, after casting the spell, no health is restored. Is there a mistake in the preview, or is there a misunderstanding about the "two squares"? We can freeze this frame and ask two questions: Is the teammate's square in the circle? Does the square he occupies touch the circle? [Switch these two rules on a 5×5 chessboard](/labs/grid-circle/)

After reading this article, I was inspired by Amit Patel's *Circle drawing on a grid*Filtering by distance from the entire map, bounding boxes, and filling line by line, we can identify contours, center positions, and sectors. The following healing techniques and two settlement rules are part of this archive's exercises. The Grid Heart method is derived from the author's work, while the Grid Surface method uses the nearest point determined by aligning a sphere with an axis to deduce a two-dimensional approach. [Patel's Interaction](https://www.redblobgames.com/grids/circle-drawing/) · [latest implementation](https://github.com/microsoft/DirectXMath/blob/df93130cf34b844ade7edd47998ed57884369176/Inc/DirectXCollision.inl#L1311-L1346)

## First, determine two side grids.

The grid width is 1, the caster is at the origin, and the radius of the closed circle is 2; touching the boundary is also considered. The center of grid A = (2, 1), with a distance squared of 5, which exceeds the radius squared by 4, meaning the center of grid A is outside the circle. If we consider the entire grid surface, the closest point to the origin is (1.5, 0.5), with a distance squared of only 2.5. Grid A can be selected under this rule. Another grid B = (2, 2) has its closest point at (1.5, 1.5), with a distance squared of 4.5; neither of these two points can be selected under the rule. Placing two people simultaneously makes it easier to see where the rule has changed compared to just looking at the entire grid.

From the highest row downwards, the five elements of the grid-based method cover grids 1, 3, 5, 3, 1 in sequence. However, if we consider only grid surface contact, the elements become 3, 5, 5, 5, 3 grids. The additional eight grids are positions of A after rotation or reflection. In both cases, the consecutive circles on the player's screen remain exactly the same. Before submitting the skill, make the grids under the target's feet light up, so that the player can foresee the settlement criteria they will use. [Interactive Board Game](/labs/grid-circle/)

<figure class="archive-figure">
  <img src="../../labs/archive-figures/circle-footprint-en.svg" width="720" height="464" loading="lazy" decoding="async" alt="The centre test selects 13 tiles. The overlap test selects 21. Tile A appears only in the overlap result.">
  <figcaption>Original diagram · The centre test selects 13 tiles. The overlap test selects 21. Tile A appears only in the overlap result.</figcaption>
</figure>

## Rescale the map while maintaining the same question

To calculate the distance for each of the 128×128 squares, 16,384 squares need to be visited. If the center of the circle is at (64, 64) and the radius is 2, starting from coordinates 62 to 66, only 25 centers remain to be tested. By comparing the squared distances for each square, the same 13 centers are identified. Patel also demonstrated how to calculate the leftmost and rightmost centers using Pythagorean relationships. Although the number of candidate tests has decreased, operations such as taking the square root, rounding, and listing the squares still incur costs. No timing was performed on the target machine, and it is not possible to provide a frame time benefit from just a few iterations. [Bounding Box and Clipping](https://www.redblobgames.com/grids/circle-drawing/#bounding-box) · [Fill in the blanks](https://www.redblobgames.com/grids/circle-drawing/#bounding-circle)

The candidate boxes also need to comply with certain criteria for judgment. In grid mode, the center can be half a grid width further from the radius, allowing the range to still potentially touch the edges. For example, if the radius is changed to 2.5, the center (3, 0) will be exactly within the third grid, with the left edge of the grid being at 2.5, just tangent to it. If the grid center rule is used to eliminate them first, then even if the subsequent precise intersection formulas are correct, nothing can be saved. The boundaries of the map can be trimmed at this step as well.

## A runnable recomp

Here is the translated article into professional English: An enumeration of a 9×9 board that can accommodate edges is provided below. For a fixed-size unit square, the closest distance on one axis is equal to the absolute value of the center difference minus half the width, with negative values rounded to zero. Axes located within the projection of the squares contribute zero. This notation can also accommodate casting positions that fall at the intersection of four squares.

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

Only the circle center moved in the last row. Under the cell-area intersection test, the footprint grew from 21 cells to 24. If the preview follows the mouse continuously but release snaps the center to the middle of a cell, an ability can select different targets before and after the click. Use a single landing-position function for preview and resolution, and exercise it with the three coordinate sets above.

## Draw the boundaries for the player, and then ask again who can be healed.

Patel demonstrated a drawing technique that can be easily misused: only the leftmost and rightmost cells are lit per row, leaving gaps near the top and bottom. The eight-sided symmetry helps to outline the shape, while on the axis and diagonal lines, duplicate coordinates arise. Artists can repeatedly color the same pixel, but if the gameplay logic requires a blood point for each coordinate, it should be avoided by avoiding duplicates. Another section explored how a half-radius and moving the center of rotation can change the appearance. The fan-shaped sections clearly distinguish between checking the central direction and additionally checking the corner points. All these choices can alter the way the image is interpreted. [Contour and Duplicate Coordinates](https://www.redblobgames.com/grids/circle-drawing/#outline) · [Center of Circle and Half-Grid](https://www.redblobgames.com/grids/circle-drawing/#aesthetics) · [Sector Angle Testing](https://www.redblobgames.com/grids/circle-drawing/#sector)

In UE’s white-box environment, only the caster and two teammates, A and B, can be placed. The first time, only an arc is shown to allow new players to predict who will restore health and provide reasons. The second time, the actual grid layout is displayed, with a different set of rotated targets being used to ask questions again. The difference between each prediction and the final target set is recorded. This method not only helps determine whether the program follows the selected rules but also observes whether players understand the preview. The numerical values here come from discrete geometric calculations, and the white-box exercises are left for readers to verify in their own games.
