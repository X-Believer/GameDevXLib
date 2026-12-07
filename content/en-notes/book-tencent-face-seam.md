---
kind: 章节研读
group: 腾讯游戏开发精粹 Ⅱ · 照片捏脸
categories:
- books
- engine
sourceAuthors:
- 腾讯游戏
- UWA 学堂
status: 公开章节节选研读
sources:
- label: UWA Academy · published excerpt from Tencent Game Development Essentials II
  url: https://www.cnblogs.com/uwatech/p/16422821.html
title: "Why Does the Neck Detach When a Character Looks Down, Even When the Face Looks Right?"
subtitle: Fixed boundary points and blend weights in Tencent’s published face-fitting excerpt show how a local deformation can coexist with the rest of the character.
keywords: head mesh, deformation, blend weights, seams, blend shape, character pipeline
related:
- book-tencent-face-landmarks
---

<span id="a-good-likeness-can-still-leave-a-broken-asset" aria-hidden="true"></span>

## A Better Front Likeness Can Break the Neck Seam

During character customization or head deformation, narrowing the jaw often improves facial likeness from the front, yet if the neck opening shifts along with it, the head mesh will no longer align with the body's existing edge. Section 1.2.4.3 of *Tencent Game Development Essentials II* addresses this production constraint, noting that while the face can change shape, the back of the head, crown, and neck must remain consistent to fit other assets; the authors achieve this by blending the deformed mesh with the base head and defining a ring of fixed points to restrict the reach of the deformation. [Published excerpt and Figure 1.14](https://www.cnblogs.com/uwatech/p/16422821.html)

<span id="give-one-vertex-half-the-displacement" aria-hidden="true"></span>

## Locking the Outer Ring Is Not Enough to Prevent a Ridge

To see how vertex weighting governs surface continuity near the boundary, consider a numerical example from this archive's demonstration: suppose a vertex near the seam starts at `x = 20` on the base mesh and reaches `24` under full deformation, so blending between the two states with weight `w` places it at `20 + 4w`. Setting `w = 0` leaves the original join untouched, whereas `w = 0.5` moves the vertex only halfway to `22`.

Looking at this interpolation makes it clear why verifying that the outermost ring is locked does not guarantee a clean surface. If the adjacent ring of vertices still takes on the entire displacement, a sharp ridge can form right beside the fixed boundary.

<span id="check-the-head-with-clothing-on" aria-hidden="true"></span>

## Inspecting Deformations With Hair and a High Collar

When reviewing the deformation, artists can pair the mesh with one fixed hairstyle and a high collar, inspecting the base head, an extreme jaw shape, and an intermediate setting before turning the head in each state. During the check, measuring error at a few facial landmarks alongside recording the largest gap or the exact location of any intersection at the seam separates facial accuracy from boundary behavior.

With both sets of observations in hand, an artist can decide whether to revise the likeness itself or refine the blend transition. For pipelines that ultimately deliver skeletal sliders, Section 1.2.5 of the same excerpt also examines the additional constraint of deriving usable parameter values from target landmarks. [Further discussion in the excerpt](https://www.cnblogs.com/uwatech/p/16422821.html)
