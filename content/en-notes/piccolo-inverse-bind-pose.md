---
title: "Why Should a Mesh Stay Put When the Skeleton Is in the Bind Pose?"
subtitle: "Trace one vertex influenced by one joint through the inverse bind transform, then compare the matrix product Piccolo writes to its animation result."
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses", "engine", "source"]
sourceAuthors: ["GAMES104 课程组", "BoomingTech"]
keywords: "GAMES104 Piccolo Skinning Inverse Binding Matrix Bind Pose Matrix Palette Vertices"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label": "GAMES104 Lecture 8 · Pages 69–73 of PDF", "url": "https://slides.games-cn.org/course/GAMES104_Lecture08.pdf#page=69"}, {"label": "Learning Repository · Constructing Skin Matrix", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/skeleton.cpp#L121-L153"}, {"label": "Formal Course Catalog and Video Access", "url": "https://games-cn.org/games104-slides/"}]
---

After binding a skeleton to a character mesh, playing the first animation frame can sometimes cause the entire hand to suddenly shift out of place. Instead of debugging an entire complex hierarchy right away, you can temporarily reduce the setup to a single joint and a vertex with a weight of 1 for a low-cost sanity check: when the skeleton is in its bind pose, the vertex should remain at its original model-space position.

<span id="why-is-it-necessary-to-perform-an-inverse-transformation-first" aria-hidden="true"></span>

## Why Perform an Inverse Transformation First?

Suppose a joint sits at `X=5` in model space during binding, and a vertex influenced by it sits at `X=7`, placing the vertex 2 units away from the joint. When the current pose moves the joint to `X=8`, the vertex should end up at `X=10` in model space.

Computing that target position requires two coordinate-space conversions: the inverse bind transform first maps `7` in model space back to `2` in joint space, and the joint's current model transform then maps `2` to `10`. Applying the joint's current model transform directly to the original coordinate `7` treats the offset already present in the bind pose as an additional displacement. The formula on page 71 of Lecture 8 explicitly illustrates both space conversions. [GAMES104 Lecture 8, PDF pp. 69–73](https://slides.games-cn.org/course/GAMES104_Lecture08.pdf#page=69)

<span id="verify-the-multiplication-order-in-the-engine-results" aria-hidden="true"></span>

## Verifying Matrix Multiplication Order in the Engine

In Piccolo, the engine retrieves the derived position, orientation, and scale of the bones to construct the current model-space transformation, multiplies it with the inverse T-pose matrix stored on the bone, and writes the result to the animation output for the corresponding joint. In the one-dimensional example above, the current model-space transformation during the bind pose is identical to the bind-pose transformation, so multiplying that bind-pose matrix by its inverse produces the identity transformation. This property does not depend on how matrix variables are named in code, making it a reliable first check for the skinning pipeline. [Learning Repository · Constructing Skin Matrix](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/skeleton.cpp#L121-L153)

Next, test with a rotating joint and an off-center vertex. Pure translation matrices commute, meaning a reversed multiplication order can still pass a translation-only test. Once rotation is introduced, the vertex should orbit around the joint. If single-joint positioning behaves as expected but the mesh deforms incorrectly when multiple joints contribute, inspect the vertex weights and matrix palette indices next.
