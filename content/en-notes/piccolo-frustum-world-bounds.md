---
title: "An object disappears after a translation. In which space are its bounds?"
subtitle: "Use the main camera's visibility list to identify the spaces of the frustum and bounding box, then separate broad-phase culling from per-pixel visibility."
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses", "engine", "source"]
sourceAuthors: ["GAMES104 课程组", "BoomingTech"]
keywords: "GAMES104 Piccolo Cone Removal Algorithm, Box Collider, World Space, Camera Visibility"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label": "GAMES104 Lecture 4 · Pages 44–48 of PDF", "url": "https://slides.games-cn.org/course/GAMES104_Lecture04.pdf#page=44"}, {"label": "Learning Repository · Main Camera Visibility Filtering", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/render_scene.cpp#L186-L221"}, {"label": "Formal Course Catalog and Video Access", "url": "https://games-cn.org/games104-slides/"}]
---

The designer moves a long pillar along the X-axis, and at a certain point, the pillar suddenly disappears entirely. First, draw the bounding box of the pillar together with the actual grid. If the grid has moved far away, the bounding box may still remain at the model's origin, and then the materials and lighting should not be checked at that location.

## With whom is the cone being compared?

The course notes use bounding volumes to simplify the intersection test between a camera frustum and an object. Piccolo's main-camera path builds a frustum from the projection and view matrices. For each render entity, it transforms its mesh-local bounding box using the entity's model matrix and tests the result. Only passing entities are added to the main camera's visible-mesh list. This cheap broad-phase test avoids further work on many objects clearly outside the view. [GAMES104 Lecture 4, PDF pp. 44–48](https://slides.games-cn.org/course/GAMES104_Lecture04.pdf#page=44) · [Learning repository: main-camera visibility filtering](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/render_scene.cpp#L186-L221)

## Using a boundary object for conservatism checking

Make a very long pillar only reveal its end, and perform translations, rotations, and non-uniform scaling in sequence. Record whether the bounding box and the visible list have it after the transformation. As long as the geometry still falls within the view volume, the entire entity should not disappear due to coarse screening; a slightly larger bounding box is acceptable, as it may retain an object that ultimately does not contribute any pixels, though this usually only incurs a slight additional processing cost. The costs of missed detections and retained objects are not symmetric.

Consider a pillar behind a wall. Passing the camera-frustum test means its bounding box could be visible, but a nearer opaque surface can still hide it. To evaluate occlusion culling, construct an occluder and choose a separate measurement. The list here is not an inventory of the objects that actually reach the screen.
