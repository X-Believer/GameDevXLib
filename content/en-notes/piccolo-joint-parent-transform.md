---
title: "How does changing a wrist’s local transform also move the fingers?"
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

In animation tools, the position of the fingers relative to the wrist remains unchanged, but the coordinates of the fingertips in the model change after the character turns. It is important to clarify whether we are referring to the position relative to the parent joint or the position after the entire skeleton has been synthesized. This "contradiction" is then resolved.

## Demonstrate to oneself with a two-dimensional skeleton

Ignore scale. Put the parent joint at model coordinates (3, 0) and give the child a parent-space offset of (1, 0). The child begins at (4, 0). Rotate the parent in place by a positive 90 degrees around the vertical axis. The offset becomes (0, 1), and the child moves to (3, 1). The stored local offset is unchanged throughout. Lecture 8 first defines local joint poses, then follows the parent hierarchy to construct model-space poses. [GAMES104 Lecture 8, PDF pp. 60–68](https://slides.games-cn.org/course/GAMES104_Lecture08.pdf#page=60)

## Which event occurs first in Piccolo?

When establishing the skeleton, nodes are found by their indices and their parent bones. When updating the derived positions of nodes, local offsets are adjusted using the scaling of the parent bone, followed by applying the direction of the parent bone, and finally adding the derived position of the parent bone. If there is no parent node, the root node path is used. If the character's translation is correct but rotation appears to be circling around the world origin, it is possible to record both the parent position, direction, and child local offset. This helps to determine whether the translation was applied before or after the rotation. [Learning Repository · Node Inheritance and Parent Transformation](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/node.cpp#L35-L63) · [Learning Repository · Establishing Parent-Child Relationships in Bones](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/skeleton.cpp#L26-L36)

Translate the parent alone, then rotate it alone, then add nonuniform scale. Change one input at a time and check both the coordinate axes and the connections between joints. These views usually reveal a reversed coordinate-space conversion more clearly than the skinned hand alone.
