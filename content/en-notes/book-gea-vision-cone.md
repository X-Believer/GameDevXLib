---
title: Why does moving a target farther away change a view-cone test?
subtitle: Use two characters from the Game Engine Architecture math exercises to find where distance sneaks into a dot product.
kind: 章节研读
group: 游戏引擎架构 · 3D 数学习题
categories:
- books
- engine
sourceAuthors:
- Jason Gregory
keywords: vectors, dot product, view cone, normalization, angle, perception
status: 作者站公开习题对读
sources:
- label: Author’s site · 3D Math Problems, Problem 2
  url: https://www.gameenginebook.com/resources/GEA_MathProblems.pdf
- label: Book contents and 3D math chapter
  url: https://www.gameenginebook.com/toc.html
---

Two targets stand along the same ray in front of a guard. The farther one backs away without changing direction from the guard. If only that farther target passes the angle test, check whether displacement length leaked into the calculation. Plot the guard’s heading and both targets before working through the exercise’s dot product.

## Separate direction from distance

Problem 2 gives two characters’ positions and facing directions and asks whether a target lies inside an observer’s view cone. A positive dot product between the forward vector and the displacement is enough if all you want is the forward half-plane. To restrict the field of view to 45° on either side, you need an angle test. Comparing an unnormalized displacement against a fixed cosine threshold lets distance affect that test. [Companion exercises, Problem 2](https://www.gameenginebook.com/resources/GEA_MathProblems.pdf#page=3)

## Put two targets on the same ray

Set the observer at the origin, facing (1, 0). Put A at (1, 2) and B at (10, 20). Both lie in the same direction. Their direction cosine is 1/√5, about 0.447, less than cos(45°), about 0.707. Both are outside the cone. The raw dot products, however, are 1 and 10, so comparing them to 0.707 wrongly accepts both. Now move A to (0.1, 0.2). The faulty test changes its answer even though the direction is identical. These coordinates are this archive’s worked example.

```cpp
// For a top-down UE view cone, safely normalize in the plane to remove distance and pitch.
const FVector ToTarget = (Target - Eye).GetSafeNormal2D();
const FVector Look = Forward.GetSafeNormal2D();
// Let other perception rules handle a coincident target or a degenerate facing direction.
const bool bInside = !ToTarget.IsNearlyZero() && !Look.IsNearlyZero()
    && FVector::DotProduct(Look, ToTarget) >= FMath::Cos(HalfAngleRadians);
```

![A at (1, 2) and B at (10, 20) lie on the same ray, outside the 45-degree threshold.](/labs/archive-figures/book-gea-vision-cone-en.svg)

*Original geometry diagram showing the upper half of the view cone. Moving along the highlighted ray does not change the angular result.*

## What else must pass before the observer sees the target?

The cone answers only the angle question. The target might be behind a wall or beyond the perception range. Log angle, range, and clear line of sight separately so you know where to investigate an NPC that occasionally spots a player through a wall. For a genuinely three-dimensional field of view, keep the height component. The planar code above deliberately serves a top-down level.
