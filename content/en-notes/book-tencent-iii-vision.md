---
title: "Teammate Enters Brush: Who Sees the Enemy Behind the Wall?"
subtitle: A fixed battlefield separates the jobs of the terrain grid, local visibility masks, and team vision. It also lets us estimate what halving the cell width
  costs.
kind: 章节研读
group: 腾讯游戏开发精粹 · 第三卷
categories:
- books
- engine
sourceAuthors:
- 腾讯游戏
keywords: MOBA, fog of war, FOV, FastLOS, visibility query, brush, vision source, mask, grid
status: 授权电子版第二章选节研读
sources:
- label: WeRead · Chapter 2
  url: https://weread.qq.com/web/reader/04132db0813ab9574g0183d6k45c322601945c48cce2e120
- label: Copyright page and editorial board
  url: https://weread.qq.com/web/reader/04132db0813ab9574g0183d6
related:
- book-tencent-sdf-wall
---

<span id="express-the-problem-as-a-query" aria-hidden="true"></span>

## Framing Team Vision as a Reusable Query

Picture a hero approaching a river with a teammate nearby and an enemy just around a corner. Targeted abilities, basic attacks, and AI logic can all ask the same question: can our team see that enemy here and now? If each system casts its own rays from every teammate, adding units and summons causes the same terrain to be tested repeatedly. Chapter 2 builds on a fixed-size battlefield by precomputing recurring occlusion relationships, then updating team vision as units move. [Chapter 2, Section 2.1](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6k45c322601945c48cce2e120)

When reading the chapter, it helps to separate the three stages shown in Figure 2.4. Offline data captures which areas fixed terrain blocks when looking out from a cell. At runtime, the system gathers vision sources such as heroes and minions and updates which cells each team currently sees. Rendering turns those cells into a fog boundary, interpolating or blurring it for display. A soft, translucent edge on screen is a visual presentation; gameplay logic still needs a clear visibility answer. [Chapter 2, Section 2.1 and Figure 2.4](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6k45c322601945c48cce2e120)

<span id="what-do-the-wall-the-brush-and-the-teammate-contribute" aria-hidden="true"></span>

## What Walls, Brush, and Teammates Add

Walls cut off lines of sight, while brush also carries gameplay rules. Even at the same distance, visibility can differ between two characters in the same patch of brush and two characters in different patches. A single boolean flag for "has brush" cannot tell which patch a cell belongs to. The chapter illustrates masks from three observer positions—outside the brush, inside patch A, and inside patch B—and explains assigning static cell properties via brushes or marked geometric regions. [Chapter 2, Section 2.1.1 and Figures 2.6–2.9](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6k45c322601945c48cce2e120)

Back by the river, a wall blocking one hero does not settle whether the enemy is hidden from the whole team; another teammate may still see that cell from the side. Conversely, wiping visibility the moment the last source leaves is wrong when rules keep vision briefly. Lingering vision in the chapter shows a fast-moving source leaving a short visible trail, which helps test whether a cell is directly seen right now against whether gameplay rules still treat it as visible. [Chapter 2, Section 2.1 and Figures 2.1–2.3](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6k45c322601945c48cce2e120)

<span id="how-much-more-work-comes-with-half-size-cells" aria-hidden="true"></span>

## Cost of Finer Grids and Where Query Time Goes

For a quick hand calculation, suppose a 100 m square practice map uses 1 m cells, giving roughly 10,000 observer positions. Switching to 0.5 m cells raises that count to 40,000. If the physical viewing radius stays the same, each local mask also holds about four times as many candidate cells. Under a naive layout that stores an equal-sized, independent, dense mask per cell, this data portion can approach sixteen times as much, though boundary clipping, mask sharing, and compression all shift real numbers. The maximum radius used to generate masks must also match gameplay range, because raising range past that bound requires regeneration. [Chapter 2, Section 2.1.1](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6k45c322601945c48cce2e120)

Whenever "constant-time query" comes up, pin down which step is meant. Reading the cell value for a target position is cheap once the team grid is updated, whereas building masks, handling multiple sources, and updating cells still take time. In a prototype, you can hold the map and enemy count fixed, gradually add moving vision sources, and measure per-frame updates, 100,000 random point queries, and static mask memory separately to see whether a version saved work or traded time for memory.

This note is based on the November 2024 edition from the Publishing House of Electronics Industry, ISBN 9787121489402, covering the Chapter 2 introduction, team sharing and lingering vision in Section 2.1, and the offline grid and masks through Figure 2.9 in Section 2.1.1, with Section 2.3 cross-checked on where the approach applies; the copyright page credits Tencent Games. [Chapter 2](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6k45c322601945c48cce2e120) · [Edition and credits](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6)
