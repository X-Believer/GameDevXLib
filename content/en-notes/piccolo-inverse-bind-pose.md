---
title: "Why should a mesh stay still when its skeleton is in the bind pose?"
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

After binding the skeleton to the character, the entire hand suddenly shifted once when the first frame was played. You can temporarily reduce a complex character to a single joint and a vertex with a weight of 1 to perform a simple verification: when the character is in the bound pose, the vertex should still be at its original model space position.

## Why is it necessary to perform an inverse transformation first?

Suppose a joint's bind-pose model position is X=5 and the vertex is at X=7. The vertex is 2 units from the joint. If the current pose moves the joint to X=8, the vertex should reach X=10. The inverse bind transform maps 7 back to 2 in joint space. The joint's current model transform then maps 2 to 10. Applying the current transform directly to the original 7 treats the position already present in the bind pose as another offset. The formula on page 71 of Lecture 8 shows both space conversions. [GAMES104 Lecture 8, PDF pp. 69–73](https://slides.games-cn.org/course/GAMES104_Lecture08.pdf#page=69)

## Verify the multiplication order in the engine results

Piccolo obtains the derived position, orientation, and scale of the bones, constructs the current model space transformation, and then multiplies it with the inverse T matrix saved from the bones. The result is written to the animation output for the corresponding joints. In this one-dimensional example for this archive, the current transformation during binding is the same as the binding transformation, and the product should be a unit transformation. This property does not depend on the names given to the matrix variables; it is suitable as a first test. [Learning Repository · Constructing Skin Matrix](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/skeleton.cpp#L121-L153)

Next, rotate a joint and test an off-center vertex. Pure translations commute, so a reversed matrix order can pass a translation-only test. Once you add rotation, the vertex should rotate around the joint. If its position looks right with one joint but deforms incorrectly when several joints contribute, inspect the weights and palette indices.
