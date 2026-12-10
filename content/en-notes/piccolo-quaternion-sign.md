---
title: "Why Can a Bone Swing a Full Circle When Adjacent Keyframes Barely Change Orientation?"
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

When adjacent keyframes share nearly identical final orientations yet the transition swings through an unexpected, near-full rotation, the quaternion signs and interpolation path are the first places to check. A unit quaternion $q$ and its negation $-q$ represent the exact same 3D rotation, forming a double cover over $SO(3)$. In normalized linear interpolation (NLERP) without sign alignment, the trajectory does not follow a great-circle major arc on $S^3$; instead, it linearly blends components along a 4D chord between the endpoints before projecting back onto the unit hypersphere. Consequently, when two endpoints sit close to opposite signs without being exact antipodes, blending their raw components drives the chord across the far side of the hypersphere, producing a long-way detour in 3D orientation. This differs from the exact antipodal degeneracy between $q$ and $-q$: blending exact opposites yields $(1 - 2t)q$, which collapses into an unnormalizable zero vector at $t = 0.5$, while normalizing at any other $t$ still recovers the original orientation rather than sweeping a full circle.

<span id="align-the-direction-before-averaging" aria-hidden="true"></span>

## Aligning Quaternion Signs Before Averaging

An extreme edge case makes the danger of direct component averaging obvious: suppose the current key stores $q$ and the next key happens to store $-q$. Evaluating the midpoint at $t=0.5$ by averaging the four components produces a zero vector, which cannot be normalized into a valid rotation.

In the pinned version of Piccolo, Quaternion::nLerp begins by computing the dot product between the start and target quaternions; when shortest_path is true and the dot product is negative, it negates the target quaternion before linearly blending the components and normalizing, and skeletal animation sampling passes true for this parameter at its call site. Aligning the endpoints into the same hemisphere prevents both the zero-vector degeneracy at exact antipodes and unnecessary long-path rotations caused by mismatched signs. Geometrically, a negative 4D dot product simply indicates that the angle between the two endpoints on $S^3$ exceeds 90 degrees, which is distinct from a minimum relative 3D rotation angle exceeding 180 degrees and should not be conflated with it. Similarly, Lecture 8 of Games104 treats quaternion sign alignment separately from NLERP's non-constant angular velocity characteristics, keeping the two concerns distinct when diagnosing animation transition artifacts. [GAMES104 Lecture 8, PDF pp. 77–84](https://slides.games-cn.org/course/GAMES104_Lecture08.pdf#page=77) · [Learning repository: keyframes and rotation sampling](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/skeleton.cpp#L50-L96) · [Learning repository: shortest-path test and normalization](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/core/math/quaternion.cpp#L391-L405)

<span id="how-to-measure-short-circuiting-and-even-walking" aria-hidden="true"></span>

## Testing Shortest-Path Selection Separately from Angular Velocity

When verifying interpolation behavior, it helps to separate choosing the right direction from maintaining uniform speed across two distinct checks. For the first check, set $q$ and $-q$ as the two endpoints, sample several arbitrary values of $t$, and confirm that the resulting orientation stays consistent without flipping. For the second check, pick two rotations separated by a wider angle, divide $t$ into four equal intervals, and measure how many degrees the joint actually rotates within each segment.

Keep in mind that NLERP applies its linear step across the four quaternion components, so after normalization, the resulting angular velocity is generally not constant. Enabling the shortest path ensures a sensible directional choice, but it does not guarantee that equal time intervals produce equal angular displacements.

In practice, if a joint flips abruptly across a keyframe boundary, check quaternion sign handling first. If the trajectory follows the right direction and only the pacing differs from the animator's intent, move on to comparing SLERP or adjusting keyframe timing. Logging these two symptoms separately keeps a simple quaternion sign oversight from triggering an unnecessary redesign of the entire animation system.
