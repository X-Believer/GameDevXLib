---
title: "View-frustum culling"
subtitle: "A camera facing a town can reject off-screen bounds before submitting meshes."
kind: "游戏算法"
group: "渲染与空间索引"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["视锥剔除","View-frustum culling","渲染与空间索引","frustum-culling","game development","算法回顾"]
sources: [{"label":"Gribb 与 Hartmann · Frustum planes","url":"https://scottfielder.com/Literature/fast-extraction-viewing-frustum-planes-from-world-view-projection-matrix.pdf"}]
---

## Where it fits

A camera facing a town can reject off-screen bounds before submitting meshes.

## How it works

Test bounds against the six clip-space-consistent planes. If the most inward corner is outside one plane, the box is outside.

```text
for plane in camera_planes_with_inward_normals:
  positive = corner_maximizing_dot(bounds, plane.normal)
  if dot(plane.normal, positive) + plane.offset < 0: return culled
return candidate
```

## A test to run

Move the camera through the near plane. Recheck plane signs and depth conventions when switching rendering backends or reverse depth. [Gribb 与 Hartmann · Frustum planes](https://scottfielder.com/Literature/fast-extraction-viewing-frustum-planes-from-world-view-projection-matrix.pdf)
