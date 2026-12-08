---
title: "Why Does a Ray Crossing the Floor Miss the Triangle?"
subtitle: "Use three hand-checkable rays to separate a plane intersection from a triangle hit."
kind: "章节研读"
group: "游戏引擎架构 · 3D 数学习题"
categories: ["books","engine"]
sourceAuthors: ["Jason Gregory"]
keywords: "ray triangle picking plane intersection edge tolerance"
status: "作者站公开习题对读"
sources: [{"label":"Companion mathematics problems · Ray Versus Triangle","url":"https://www.gameenginebook.com/resources/GEA_MathProblems.pdf"},{"label":"Book contents and 3D mathematics chapter","url":"https://www.gameenginebook.com/toc.html"}]
---

Click the floor in an editor and a ray runs from the camera through the cursor. Even when the ray crosses the floor’s height, it can land outside the triangle you meant to select. The companion exercise for *Game Engine Architecture* separates the checks so you can tell whether the ray points the wrong way, missed the target triangle, or never met the plane.



## Crossing the Floor’s Height Does Not Select a Floor Tile

Companion exercise 5 asks for the triangle’s plane, the intersection between a parametric line and that plane, and finally an inside-triangle test. Imagine selecting a floor in the editor: its plane extends forever, whereas the visible tile has edges. Stop after finding the plane intersection and a click outside the floor can still select it. [Ray Versus Triangle exercise](https://www.gameenginebook.com/resources/GEA_MathProblems.pdf)



## Try Three Landing Points on the Same Triangle

Take vertices `(0,0,0)`, `(2,0,0)`, and `(0,2,0)`, which lie on the plane `z=0`. Fire a unit ray straight down from `z=1`, and all three test cases reach the plane at `t=1`.

* **Landing point `(0.5,0.5)`**: Lies inside the triangle.
* **Landing point `(1.5,1.5)`**: Sits inside the triangle’s enclosing square, yet past its diagonal edge, placing it outside the triangle.
* **Landing point `(1,1)`**: Falls directly on that diagonal edge, where the project’s boundary convention determines how it is handled.

Here the conditions are simple enough to check by hand: `x≥0`, `y≥0`, and `x+y≤2`.

<span id="record-a-reason-when-a-ray-misses" aria-hidden="true"></span>

## Record a Reason When a Ray Misses, Then Check Seams

Handle a nearly parallel ray direction before computing the plane intersection, and treat a negative `t` as a point behind the ray origin. Instead of returning only a bare true or false, log four outcomes—parallel, behind the origin, outside the triangle, and hit—and assign each a fixed test input.

If artists can reproduce the issue only on mesh seams, focus on how adjacent triangles handle tolerance and ownership for their shared edge rather than guessing across the entire picking pipeline.
