---
title: Why does a cylindrical wind field catch a character beyond its exit?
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

## Being close to the axis answers only half the question

A companion exercise to *Game Engine Architecture* starts with an infinite line, then asks how to make a wind field affect objects entering a cylindrical boundary. A character can stand just beyond the exit, directly on the axis, and have zero radial distance. Testing the radius alone makes the tunnel extend indefinitely at both ends. [Original Wind Tunnel exercise](https://www.gameenginebook.com/resources/GEA_MathProblems.pdf#page=5)

## Keep the axial and radial distances separate

Put the entrance at A = (0, 0, 0), the exit at B = (0, 0, 6), and set the radius to 2. For a character at P, calculate the axial distance s = (P − A) · U, where U is the unit vector from A to B. The point lies between the end planes if 0 ≤ s ≤ 6. Subtract the axial component to get the radial offset (P − A) − sU. Its length must be at most 2. This example includes the end faces and side surface in the gameplay region.

| Character position | Axial distance | Distance from axis | Affected by wind? |
| --- | ---: | ---: | --- |
| (1, 0, 3) | 3 | 1 | Yes |
| (0, 0, 7) | 7 | 0 | No, beyond the exit |
| (3, 0, 2) | 2 | 3 | No, outside the side wall |

## Draw the shape you might implement by mistake

These points expose another common implementation. Clamp the projected position to the line segment and only test distance from that clamped point. The resulting shape has hemispherical ends: it is a capsule. The second test point sits just 1 unit from the exit and would pass. Put all three points in the editor as debug markers. A level might deliberately call for rounded airflow, in which case a capsule is appropriate. The level preview should match the actual test.
