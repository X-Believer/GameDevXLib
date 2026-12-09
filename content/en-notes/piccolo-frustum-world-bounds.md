---
title: "Why an Entire Pillar Vanishes: Understanding Main Camera Frustum Culling in Piccolo"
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

During level debugging, you might run into a puzzling phenomenon: a long pillar aligned along the X-axis is slowly translated along that same axis, and even though one end of the pillar clearly remains inside the camera frame with nothing blocking it, the entire mesh suddenly disappears once it crosses a certain threshold.

When facing this issue, the first step is not to rush into rewriting the rendering pipeline, but to turn on debug visualization and render both the actual mesh and its bounding box simultaneously. By comparing their positions, you can inspect whether the initial local bounding box is mistakenly being used as the world-space bounding box. It is crucial to understand that in frustum testing, having the model origin or the bounding box center fall outside the view volume does not prove that the entire box is outside. Even if you observe in the debug view that the bounding box fails to move along with the mesh, you should treat this strictly as a starting lead and continue investigating along the chain of spatial transformations, update timing, and the coordinate space used by the debug drawer, rather than jumping to the conclusion that it is a confirmed engine defect.

<span id="with-whom-is-the-cone-being-compared" aria-hidden="true"></span>

## Which Bounding Box Does the Main Camera Test?

To understand how the main camera actually filters visible objects, we can cross-reference slides 44 to 48 of the GAMES104 Lecture 4 PDF alongside the corresponding learning repository implementation. [GAMES104 Lecture 4, PDF pp. 44–48](https://slides.games-cn.org/course/GAMES104_Lecture04.pdf#page=44) During the visibility preparation phase in Piccolo, the main camera culling routine `updateVisibleObjectsMainCamera` first clears the existing visible mesh list, and then multiplies the projection matrix by the view matrix to construct the current view frustum.

Next, the routine iterates through each entity, grabs the minimum and maximum corners of the mesh's local axis-aligned bounding box, and applies the entity's model matrix via `BoundingBoxTransform`. The resulting world-space axis-aligned bounding box is then tested as a whole against the view frustum, and only candidates that pass this test are appended to the visible node list. [Learning repository: main-camera visibility filtering](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/render_scene.cpp#L186-L221)

This coarse culling pass is designed to reduce downstream processing overhead on objects that are obviously outside the camera view, rather than performing an exact mesh intersection test. When studying this mechanism, avoid treating the box center, a single corner, the projection center, or the object origin as the deciding criterion, and do not confuse the resulting world-space axis-aligned bounding box with an oriented bounding box or an exact geometric silhouette.

<span id="using-a-boundary-object-for-conservatism-checking" aria-hidden="true"></span>

## Use a Long Pillar to Test the Frustum Boundary

To verify this behavior thoroughly in your own setup, it is helpful to construct dedicated edge cases. Position the long pillar so that only a tiny tip pokes into the view frustum, then vary its translation, rotation, and non-uniform scaling while logging the transformed bounding box and the resulting candidate list. As long as the bounding box conservatively encloses the mesh, the object should never be dropped by frustum culling when even a small portion of its actual geometry lies inside the frustum. Because a conservative bounding box can become larger than the mesh—especially under rotation or non-uniform scaling—it may keep candidates that end up contributing zero pixels, which simply incurs a bit of extra processing rather than causing missing geometry.

Finally, it helps to separate frustum culling from final pixel visibility by imagining a second pillar placed inside the view frustum directly behind an opaque wall. Passing the frustum culling test only indicates that the pillar is potentially visible within the view volume; it does not mean the object ultimately contributes pixels to the final frame. Verifying occlusion requires setting up explicit occluders and tracking separate metrics. Keep in mind that these scenarios serve as diagnostic recommendations for troubleshooting rather than recorded benchmark results.
