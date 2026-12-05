---
title: "Quaternion spherical interpolation"
subtitle: "A camera rotates between two poses at a constant angular rate along the shorter arc."
kind: "游戏算法"
group: "角色动画"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["四元数球面插值 SLERP","Quaternion spherical interpolation","角色动画","slerp","game development","算法回顾"]
sources: [{"label":"Ken Shoemake · Quaternion animation","url":"https://dl.acm.org/doi/10.1145/325334.325242"}]
---

## Where it fits

A camera rotates between two poses at a constant angular rate along the shorter arc.

## How it works

Treat unit quaternions as points on a sphere. Negate the second endpoint when the dot product is negative to select the equivalent near endpoint.

```text
dot = clamp(dot_product(a, b), -1, 1)
if dot < 0: b = -b; dot = -dot
if dot > 0.9995: return normalize(lerp(a, b, t))
theta = acos(dot)
return (sin((1-t)*theta)*a + sin(t*theta)*b) / sin(theta)
```

## A test to run

Test yaw endpoints at 179 and -179 degrees. Use normalized linear interpolation for nearly identical quaternions to avoid a tiny denominator. [Ken Shoemake · Quaternion animation](https://dl.acm.org/doi/10.1145/325334.325242)
