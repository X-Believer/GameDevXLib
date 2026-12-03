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
title: The face looks right. Why does the neck open up when the character looks down?
subtitle: Fixed boundary points and blend weights in Tencent’s published face-fitting excerpt show how a local deformation can coexist with the rest of the character.
keywords: head mesh, deformation, blend weights, seams, blend shape, character pipeline
related:
- book-tencent-face-landmarks
---

## A good likeness can still leave a broken asset

Narrowing a jaw can improve the likeness from the front. If it also moves the neck opening, the head can stop matching the body’s edge. Section 1.2.4.3 of *Tencent Game Development Essentials II* discusses this production constraint. The face can change shape while the back of the head, crown, and neck still need to fit other assets. The authors blend the deformed mesh with the base head and use a ring of fixed points to limit the deformation’s reach. [Published excerpt and Figure 1.14](https://www.cnblogs.com/uwatech/p/16422821.html)

## Give one vertex half the displacement

In this archive’s example, a vertex near the seam starts at x = 20 and reaches 24 under full deformation. Blending with weight w gives 20 + 4w. With w = 0 the original join stays put. With w = 0.5 the vertex moves only to 22. Locking the outermost ring alone does not guarantee a smooth surface. If the neighboring ring still takes the entire displacement, a sharp ridge can form beside the fixed boundary.

## Check the head with clothing on

Choose one hairstyle and a high collar. View the base head, an extreme jaw shape, and an intermediate setting, then turn the head in each case. Measure the error at a few facial landmarks. At the seam, record the largest gap or the location of an intersection. An artist can now decide whether to change the likeness or adjust the blend transition. For pipelines that deliver skeletal sliders, Section 1.2.5 discusses the further constraint of finding usable parameter values from target landmarks. [Further discussion in the excerpt](https://www.cnblogs.com/uwatech/p/16422821.html)
