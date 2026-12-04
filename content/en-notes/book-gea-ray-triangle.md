---
title: "Why does a picking ray cross the floor but miss its triangle?"
subtitle: "Use three hand-checkable rays to separate a plane intersection from a triangle hit."
kind: "章节研读"
group: "游戏引擎架构 · 3D 数学习题"
categories: ["books","engine"]
sourceAuthors: ["Jason Gregory"]
keywords: "ray triangle picking plane intersection edge tolerance"
status: "作者站公开习题对读"
sources: [{"label":"Companion mathematics problems · Ray Versus Triangle","url":"https://www.gameenginebook.com/resources/GEA_MathProblems.pdf"},{"label":"Book contents and 3D mathematics chapter","url":"https://www.gameenginebook.com/toc.html"}]
---

Click the floor in an editor and a ray runs from the camera through the cursor. It may cross the floor’s height outside the triangle you meant to select. The companion exercise for Game Engine Architecture separates the checks so you can tell whether the ray points the wrong way, missed the target triangle, or never met the plane.

## Crossing the floor’s height does not select a floor tile

Companion exercise 5 asks for the triangle’s plane, the intersection between a parametric line and that plane, and finally an inside-triangle test. Imagine selecting a floor in the editor. Its plane extends forever, but the visible tile has edges. Stop after finding the plane intersection and a click outside the floor can still select it. [Ray Versus Triangle exercise](https://www.gameenginebook.com/resources/GEA_MathProblems.pdf)

## Try three landing points on the same triangle

Take vertices (0,0,0), (2,0,0) and (0,2,0). The plane is z=0. Fire a unit ray straight down from z=1. All three cases reach the plane at t=1. The point (0.5,0.5) is inside. The point (1.5,1.5) lies inside the triangle’s enclosing square but beyond its diagonal edge. The point (1,1) falls exactly on that edge, so the project’s boundary convention matters. Here the conditions are simple enough to check by hand: x≥0, y≥0 and x+y≤2.

## Record a reason when a ray misses

Handle a nearly parallel direction before computing the intersection. A negative t puts it behind the origin. Log four outcomes: parallel, behind the origin, outside the triangle and hit. Give each a fixed test input. If artists can reproduce the issue only on mesh seams, examine the adjacent triangles’ tolerance and ownership of their shared edge.
