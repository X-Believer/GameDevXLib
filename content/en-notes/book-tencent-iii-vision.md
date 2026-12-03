---
title: A teammate enters the brush. Who can see the enemy beyond the wall?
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

## Express the problem as a query

A hero approaches a river with a teammate behind them and an enemy around the corner. Targeted skills, basic attacks, and AI can all ask the same question. Can our team see that enemy here and now? If each system casts its own rays from every teammate, extra units and summons cause the same terrain to be tested repeatedly. Chapter 2 takes advantage of a battlefield of fixed dimensions. Precompute occlusion relationships that recur, then update team vision as units move. [Chapter 2, Section 2.1](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6k45c322601945c48cce2e120)

Separate the three stages in Figure 2.4. Offline data describes the areas fixed terrain would block when looking out from a given cell. At runtime the system gathers vision sources such as heroes and minions and updates which cells each team can see. Rendering turns those cells into a fog boundary, interpolating or blurring it for display. The soft, translucent edge is a visual treatment. A skill still needs a definite answer about visibility. [Chapter 2, Section 2.1 and Figure 2.4](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6k45c322601945c48cce2e120)

## What do the wall, the brush, and the teammate contribute?

Walls remove sightlines. Brush also carries a gameplay rule. Two characters at the same distance can have different visibility depending on whether they occupy the same patch of brush or separate patches. A single “has brush” flag cannot identify which patch a cell belongs to. The chapter shows masks from three positions: outside the brush, inside patch A, and inside patch B. It also describes assigning static cell properties using brushes or marked geometric regions. [Chapter 2, Section 2.1.1 and Figures 2.6–2.9](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6k45c322601945c48cce2e120)

Back at the river, a wall blocking one hero’s view does not tell you whether the enemy is invisible to the entire team. Another teammate may see that cell from the side. Conversely, clearing visibility the instant the last source leaves is wrong if the design preserves vision briefly. The chapter shows a fast-moving source leaving a short visible trail. Test whether a source sees a cell directly at this moment separately from whether the gameplay rules still consider it visible. [Chapter 2, Section 2.1 and Figures 2.1–2.3](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6k45c322601945c48cce2e120)

## How much more work comes with half-size cells?

For a hand estimate, cover a 100 m square practice map with 1 m grid cells. That gives roughly 10,000 observer positions. With 0.5 m cells there are 40,000. Keep the same physical viewing radius and each local mask also contains about four times as many candidate cells. In a simple representation that stores an independent, dense mask of equal size at every position, this part of the data can grow nearly sixteenfold. Clipping at boundaries, sharing masks, and compression all affect real figures. The maximum radius used to generate the masks must also cover the gameplay range. Increasing the range beyond that bound requires regeneration. [Chapter 2, Section 2.1.1](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6k45c322601945c48cce2e120)

When someone says a query is constant time, identify the particular operation. Looking up the cell at a target position is cheap after the team grid has been updated. Building masks, processing many sources, and updating cells still cost time. In a prototype, fix the map and enemy count and gradually add moving vision sources. Measure per-frame updates, the time for 100,000 random point queries, and static mask memory separately. That makes it possible to tell whether a version saved work or traded some of it for memory.

The study uses the November 2024 edition from the Publishing House of Electronics Industry, ISBN 9787121489402. It covers the Chapter 2 introduction, team sharing and lingering vision in Section 2.1, and the offline grid and masks through Figure 2.9 in Section 2.1.1. Section 2.3 was cross-checked for where the approach applies. The copyright page credits Tencent Games. [Chapter 2](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6k45c322601945c48cce2e120) · [Edition and credits](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6)
