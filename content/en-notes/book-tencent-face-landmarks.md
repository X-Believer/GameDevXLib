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
title: Why does moving the camera closer change a face generated from a photo?
subtitle: Section 1.2.3.1 of Tencent Game Development Essentials II shows how to separate capture conditions from facial proportions before fitting a head model.
keywords: facial landmarks, face fitting, coordinate normalization, stylization
---

## Why align landmarks if the detector is accurate?

Take two photos of the same face and move the camera closer for the second. Even if the detector locates both eye corners correctly in each photo, the pixel distance between them grows. Driving the head mesh from those raw distances would turn a camera movement into a change to the face. Section 1.2.3.1 of the excerpt published by UWA aligns landmark positions, scale, and orientation before addressing symmetry and smoothing. [Published excerpt and Figure 1.7](https://www.cnblogs.com/uwatech/p/16422821.html)

## Work through one coordinate by hand

In a one-dimensional example, put two reference points at 10 and 30. Their midpoint is 20 and half their separation is 10. A third point at 25 has normalized position (25 − 20) / 10 = 0.5. Now double every coordinate and add 7. The points become 27, 67, and 57, with a new midpoint of 47. The same calculation still gives 0.5. This removes translation and scale. Real photos can also contain head rotation and occlusion. The little example does not address the subsequent treatment of angles and the two eyes.

## Which error should you investigate first?

Start with a front view from a consenting test subject or a synthetic head. Enlarge the canvas, translate the image, or scale it uniformly, changing one thing at a time. The resulting face parameters should stay close. Then test a pronounced head turn, where occlusion and perspective can make the brows and eyes look asymmetric. If the subject, expression, and angle all change together, finding the stage responsible for a poor likeness becomes much harder.
