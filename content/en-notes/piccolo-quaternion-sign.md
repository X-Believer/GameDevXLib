---
title: "Why can a bone rotate the long way between two nearly identical orientations?"
subtitle: "Inspect the shortest-path option in Piccolo's animation sampling to separate equivalent rotations, quaternion signs and interpolation speed."
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses", "engine", "source"]
sourceAuthors: ["GAMES104 课程组", "BoomingTech"]
keywords: "GAMES104 Piccolo Skeletal Animation, Quaternion NLERP, Keyframes, Shortest Path SLERP"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label": "GAMES104 Lecture 8 · Pages 77–84 of the PDF", "url": "https://slides.games-cn.org/course/GAMES104_Lecture08.pdf#page=77"}, {"label": "Learning Repository · Keyframes and Rotation Sampling", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/skeleton.cpp#L50-L96"}, {"label": "Learning Repository · Shortest Path Determination and Normalization", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/core/math/quaternion.cpp#L391-L405"}, {"label": "Formal Course Catalog and Video Access", "url": "https://games-cn.org/games104-slides/"}]
---

The joint movements seemed to skip an entire loop, but upon checking the two frames before and after, it was found that their orientations were extremely close. The problem might lie in "which path to take between the two frames". A unit quaternion q and -q represent the same rotation, but averaging the four components directly would treat them as two points that are far apart from each other.

## Align the direction before averaging

Consider the extreme case in which the next key stores exactly −q. Directly averaging at t=0.5 yields a zero vector that cannot be normalized into a rotation. Piccolo's nLerp starts by taking the dot product. With the shortest-path option enabled and a negative dot product, it negates the target quaternion before linear interpolation and normalization. The skeletal animation sampler passes true for that option. Lecture 8 treats this sign correction separately from NLERP's speed characteristics. [GAMES104 Lecture 8, PDF pp. 77–84](https://slides.games-cn.org/course/GAMES104_Lecture08.pdf#page=77) · [Learning repository: keyframes and rotation sampling](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/skeleton.cpp#L50-L96) · [Learning repository: shortest-path test and normalization](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/core/math/quaternion.cpp#L391-L405)

## How to measure "short-circuiting" and "even walking"?

Using q and −q as the two endpoints, select any number of t values to ensure consistent orientation. The second group of rotations involves angles with larger intervals, dividing t into four equal segments and observing the actual degree of rotation in each segment. The linear steps of NLERP occur in the quaternion components, and the normalized angular velocity is not always constant. The shortest path ensures reasonable selection, but it does not guarantee that equal time intervals correspond to equal angular displacements.

If motion flips abruptly at a keyframe boundary, check sign handling first. If the path is correct but its speed differs from the animator's intention, compare SLERP or adjust key timing. Recording these symptoms separately keeps a quaternion sign error from prompting a redesign of the animation system.
