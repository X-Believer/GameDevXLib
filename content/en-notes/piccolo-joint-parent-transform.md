---
title: "Why Does Rotating the Wrist Move the Fingertips Without Changing Local Finger Coordinates?"
subtitle: "Calculate how parent rotation, scale and translation reach the child during Piccolo's joint update."
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses", "engine", "source"]
sourceAuthors: ["GAMES104 课程组", "BoomingTech"]
keywords: "GAMES104 Piccolo Skeletal Animation Parent-Child Transformation Local Space Model Space Nodes"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label": "GAMES104 Lecture 8 · Pages 60–68 of the PDF", "url": "https://slides.games-cn.org/course/GAMES104_Lecture08.pdf#page=60"}, {"label": "Learning Repository · Node Inheritance and Parent Transformation", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/node.cpp#L35-L63"}, {"label": "Learning Repository · Establishing Parent-Child Relationships in Bones", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/skeleton.cpp#L26-L36"}, {"label": "Formal Course Catalog and Video Access", "url": "https://games-cn.org/games104-slides/"}]
---

When inspecting skeletal transforms in animation tools, developers often run into an apparent contradiction: the position of the fingers relative to the wrist stays untouched, yet the coordinates of the fingertips inside the model shift once the character turns. Clarifying whether the readout reflects a position relative to the parent joint or a position synthesized along the entire skeleton hierarchy resolves this confusion immediately.

<span id="demonstrate-to-oneself-with-a-two-dimensional-skeleton" aria-hidden="true"></span>

## Breaking Down Local Offsets and Model Space in 2D

To see how hierarchical transforms propagate, consider a two-dimensional skeleton example where scale is ignored. Place the parent joint at model-space coordinates (3, 0) and give the child joint a fixed parent-space offset of (1, 0), which puts the child's initial model-space position at (4, 0). Now keep the parent joint fixed at (3, 0) and rotate it in place by a positive 90 degrees around the vertical axis. Throughout this operation, the stored local offset remains the exact same (1, 0) data, but applying the parent's rotation turns that offset into (0, 1) in model space, moving the child joint to (3, 1). This matches the sequence outlined in Lecture 8, which first defines local joint poses and then follows the parent hierarchy to construct model-space poses—a coordinate space that remains distinct from world space. [GAMES104 Lecture 8, PDF pp. 60–68](https://slides.games-cn.org/course/GAMES104_Lecture08.pdf#page=60)

<span id="which-event-occurs-first-in-piccolo" aria-hidden="true"></span>

## Tracing the Order of Operations in Piccolo

In engine implementations, this synthesis relies on a strict order of operations. Looking at Piccolo's approach, establishing the skeleton links nodes to their parent bones by index. When updating derived node positions, the engine adjusts local offsets using the parent bone's scaling, applies the parent bone's direction next, and adds the parent bone's derived position last, falling back to a root node path when no parent exists. If a character's translation behaves properly while rotation causes the fingers to orbit the world origin, recording the parent position, parent direction, and child local offset together helps determine whether translation was mistakenly applied before rotation. [Learning Repository · Node Inheritance and Parent Transformation](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/node.cpp#L35-L63) · [Learning Repository · Establishing Parent-Child Relationships in Bones](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/skeleton.cpp#L26-L36)

When debugging similar transform issues, it helps to translate the parent alone first, rotate it alone second, and introduce nonuniform scale last. Changing one input at a time while checking both the coordinate axes and the connections between joints usually reveals a reversed coordinate-space conversion much more clearly than inspecting a skinned hand mesh on its own.
