---
title: "视锥剔除"
subtitle: "摄像机面向城镇时，模型提交前可以先过滤明确在镜头外的包围盒。"
kind: "游戏算法"
group: "渲染与空间索引"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["视锥剔除","View-frustum culling","渲染与空间索引","frustum-culling","game development","算法回顾"]
sources: [{"label":"Gribb 与 Hartmann · Frustum planes","url":"https://scottfielder.com/Literature/fast-extraction-viewing-frustum-planes-from-world-view-projection-matrix.pdf"}]
---

## 开发场景

摄像机面向城镇时，模型提交前可以先过滤明确在镜头外的包围盒。

## 算法原理

用与投影约定一致的六个平面测试盒。若盒在任一内向平面的最靠内顶点仍在外侧，则整盒不可见。剩下的物体仍可能被遮挡。

```text
for plane in camera_planes_with_inward_normals:
  positive = corner_maximizing_dot(bounds, plane.normal)
  if dot(plane.normal, positive) + plane.offset < 0: return culled
return candidate
```

## 怎么复验

移动相机穿过近裁剪面并观察边缘物体是否闪烁。换成反向深度和不同裁剪空间约定后复核平面符号与近远边界。 [Gribb 与 Hartmann · Frustum planes](https://scottfielder.com/Literature/fast-extraction-viewing-frustum-planes-from-world-view-projection-matrix.pdf)
