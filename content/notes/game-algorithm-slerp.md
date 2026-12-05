---
title: "四元数球面插值 SLERP"
subtitle: "镜头从两个姿态之间转动时，希望相同的时间步产生相同的转角，并避免绕远路。"
kind: "游戏算法"
group: "角色动画"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["四元数球面插值 SLERP","Quaternion spherical interpolation","角色动画","slerp","game development","算法回顾"]
sources: [{"label":"Ken Shoemake · Quaternion animation","url":"https://dl.acm.org/doi/10.1145/325334.325242"}]
---

## 开发场景

镜头从两个姿态之间转动时，希望相同的时间步产生相同的转角，并避免绕远路。

## 算法原理

将单位四元数作为球面上的点。若点积为负，取第二端点的相反数使其表示同一旋转的近端。经球面插值可维持等角速度。

```text
dot = clamp(dot_product(a, b), -1, 1)
if dot < 0: b = -b; dot = -dot
if dot > 0.9995: return normalize(lerp(a, b, t))
theta = acos(dot)
return (sin((1-t)*theta)*a + sin(t*theta)*b) / sin(theta)
```

## 怎么复验

用偏航 179 度与负 179 度对照，正确结果应走短弧。两四元数非常接近时改用归一化线性插值以避免极小分母。 [Ken Shoemake · Quaternion animation](https://dl.acm.org/doi/10.1145/325334.325242)
