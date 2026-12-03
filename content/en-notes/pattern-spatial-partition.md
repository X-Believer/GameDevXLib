---
title: Two characters stand half a step apart. Why does the grid miss them?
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

## Neighbors can occupy different cells

Putting characters into grid cells cuts down the number of candidate pairs. Sharing a cell and being close enough to interact are separate tests. In his discussion of interaction radius, Nystrom includes neighboring cells in the search. The grid gathers candidates quickly. Distance determines whether the interaction happens. If a character moves and its grid membership stays out of date, even a correctly sized search can miss it. [Relevant passage in the manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/spatial-partition.markdown#L291-L345)

## Five coordinates expose two misses

For this archive’s Python example, the cell width is 10 and the interaction radius is 1. Number five points from zero, in this order: (9.8, 3), (10.2, 3), (18, 3), (10.1, 3.1), and (30, 3). Checking every distinct pair gives three pairs within range: 0–1, 0–3, and 1–3. Restricting the search to each point’s own cell finds only 1–3. The first two pairs straddle the boundary at x = 10. Keep this tiny input as a regression case. It gives you a correct answer that is independent of the candidate-gathering code you want to optimize.

## What changes if the radius doubles?

Searching one ring of neighboring cells works only while the query cannot reach beyond that ring. If the radius can exceed the cell width, calculate the minimum and maximum cell coordinates covered by the query bounds, then visit every cell in that range. Give every candidate pair a unique order so it triggers only once. When comparing implementations, check the number of candidates, the final pairs, and the number of interactions. Frame time alone cannot tell you when a faster query has silently skipped some of the work.
