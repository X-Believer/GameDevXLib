---
title: "Why Does a Cylindrical Wind Field Still Lift Characters Past the Exit?"
subtitle: An axial projection and a radial distance turn an infinite line into a gameplay region with an entrance, an exit, and a radius.
kind: 章节研读
group: 游戏引擎架构 · 3D 数学习题
categories:
- books
- engine
sourceAuthors:
- Jason Gregory
keywords: wind tunnel, wind field, projection, cylinder, distance, collision volume
status: 作者站公开习题对读
sources:
- label: Author’s site · 3D Math Problems, Problem 4
  url: https://www.gameenginebook.com/resources/GEA_MathProblems.pdf
- label: Book contents and 3D math chapter
  url: https://www.gameenginebook.com/toc.html
---

Suppose you are tuning a cylindrical wind zone in a level and a character steps past the exit yet still gets caught in the airflow. That behavior often happens when the check only measures distance from the axis and leaves the ends open.



## Being Close to the Axis Answers Only Half the Question

A companion exercise to Game Engine Architecture starts with an infinite line, then asks how to make a wind field affect objects entering a cylindrical boundary. A character standing just beyond the exit along the wind direction can still have zero distance to the axis, so testing the radius alone makes the tunnel extend indefinitely at both ends. [Original Wind Tunnel exercise](https://www.gameenginebook.com/resources/GEA_MathProblems.pdf#page=5)

<span id="keep-the-axial-and-radial-distances-separate" aria-hidden="true"></span>

## Keep Axial and Radial Distances Separate, and Match the Preview

Place the entrance center at A = (0, 0, 0), the exit center at B = (0, 0, 6), and set the radius to 2. For a character at P, compute the axial distance s = (P − A) · U using the unit vector U from A to B; the point lies between the end planes when 0 ≤ s ≤ 6, and subtracting the axial component gives the radial offset (P − A) − sU, whose length must be at most 2. This setup includes both end faces and the side surface in the active gameplay region.

| Character position | Axial distance | Distance from axis | Affected by wind? |
| --- | ---: | ---: | --- |
| (1, 0, 3) | 3 | 1 | Yes |
| (0, 0, 7) | 7 | 0 | No, beyond the exit |
| (3, 0, 2) | 2 | 3 | No, outside the side wall |

<span id="draw-the-shape-you-might-implement-by-mistake" aria-hidden="true"></span>

## Visualize the Easy-to-Miss Shape in the Editor


These test points also expose another common implementation: clamping the projected position to the segment endpoints and testing distance from that clamped point produces hemispherical caps at both ends, forming a capsule. The second test point sits just 1 unit past the exit and would pass under that check. When testing a wind field, placing all three points in the editor as debug markers helps verify behavior; if a level deliberately calls for rounded airflow, a capsule can be an intentional choice, provided the level preview matches the actual test.
