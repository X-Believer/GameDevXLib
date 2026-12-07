---
title: "Two Characters Are Half a Step Apart—Why Can’t a Grid Query Find the Neighbor?"
subtitle: Five points and a brute-force comparison reveal which neighbors a spatial query overlooks at cell boundaries.
kind: 章节研读
group: Game Programming Patterns · 原作者公开书稿
categories:
- books
- engine
- source
sourceAuthors:
- Robert Nystrom
keywords: spatial partition, neighbor query, broad phase, uniform grid, query radius
status: 公开书稿选节与实例推演
sources:
- label: Author’s manuscript · At arm’s length
  url: https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/spatial-partition.markdown#L291-L345
---

Picture two characters standing in the open, less than half a step apart, yet an interaction fails to fire. Teams that adopt a spatial grid often hit this surprise: characters are already in the grid, so why do nearby targets slip past?

<span id="neighbors-can-occupy-different-cells" aria-hidden="true"></span>

## Sharing a Cell Is Not Being in Range

Putting characters into grid cells cuts down the number of candidate pairs, but sharing a cell and being close enough to interact are separate tests. The grid gathers candidates quickly, while actual distance determines whether the interaction happens. In his discussion of interaction radius, Nystrom includes neighboring cells in the search because nearby entities frequently land on opposite sides of a cell boundary.

Searching only a single cell leaves out neighbors just across the line. Even when the search covers neighboring cells, if a character moves and its grid membership stays out of date, a query can still miss it. [Relevant passage in the manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/spatial-partition.markdown#L291-L345)

<span id="five-coordinates-expose-two-misses" aria-hidden="true"></span>

## Five Coordinates and a Regression Case

For this archive’s Python example, the cell width is 10 and the interaction radius is 1. Number five points from zero in this order: `(9.8, 3)`, `(10.2, 3)`, `(18, 3)`, `(10.1, 3.1)`, and `(30, 3)`.

Checking every distinct pair gives three pairs within range: 0–1, 0–3, and 1–3. Restricting the search to each point’s own cell finds only 1–3. The first two pairs straddle the boundary at `x = 10`, which explains why single-cell lookup drops them.

Keep this tiny input as a regression case. It gives you a correct answer that is independent of the candidate-gathering code you want to optimize, making it easier to catch regressions while tuning queries.

<span id="what-changes-if-the-radius-doubles" aria-hidden="true"></span>

## Larger Radii, Pair Ordering, and Verification

Searching one ring of neighboring cells works only while the query cannot reach beyond that ring. If the radius can exceed the cell width, calculate the minimum and maximum cell coordinates covered by the query bounds, then visit every cell in that range.

Once candidates are gathered, give every candidate pair a unique order so it triggers only once. When comparing implementations, check the number of candidates, the final pairs, and the number of interactions; frame time alone cannot tell you when a faster query has silently skipped some of the work.
