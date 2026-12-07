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
title: "Why Does Moving the Camera Closer Change Photo-to-Face Sculpting Results?"
subtitle: Section 1.2.3.1 of Tencent Game Development Essentials II shows how to separate capture conditions from facial proportions before fitting a head model.
keywords: facial landmarks, face fitting, coordinate normalization, stylization
---

<span id="why-align-landmarks-if-the-detector-is-accurate" aria-hidden="true"></span>

## When the Landmark Detector Is Accurate, Why Does the Head Mesh Still Shift?

Take two photos of the same face, moving the camera closer for the second shot. Even if the landmark detector locates both eye corners accurately in each frame, the pixel distance between them still increases in the closer image. Feeding those raw pixel distances directly into a head mesh rig turns simple camera movement into an unintended change to facial proportions.

In Section 1.2.3.1 of the book excerpt published by UWA, the pipeline aligns landmark positions, scale, and orientation first, before moving on to symmetry and smoothing. [Published excerpt and Figure 1.7](https://www.cnblogs.com/uwatech/p/16422821.html) Locking down a shared spatial baseline keeps downstream blendshape or bone parameters from drifting whenever framing changes.

<span id="work-through-one-coordinate-by-hand" aria-hidden="true"></span>

## Working Through One Coordinate by Hand

A simplified one-dimensional example shows how normalization strips out translation and uniform scaling:

* **Initial coordinates**: Place two reference points at `10` and `30`. Their midpoint is `20` and half their separation is `10`, giving a third point at `25` a normalized position of `(25 - 20) / 10 = 0.5`.
* **Transformed coordinates**: Double every coordinate and add `7`. The three points move to `27`, `67`, and `57`, yielding a new midpoint of `47` and a half-separation of `20`. Running the exact same formula gives `(57 - 47) / 20 = 0.5`.

Subtracting the midpoint and dividing by the half-span cancels both translation and overall scale. Real photographs, however, can also introduce head rotation and self-occlusion, so this small one-dimensional example does not account for how the book subsequently handles rotation angles and the two eyes.

<span id="which-error-should-you-investigate-first" aria-hidden="true"></span>

## Which Error Should You Isolate First?

When validating your own photo-driven character pipeline, isolate one source of variation at a time:

1. **Verify pure 2D framing changes first**: Start with a front-facing image from a consenting test subject or a synthetic head, then enlarge the canvas, translate the frame, or scale it uniformly—changing only one variable per test. Ideally, the resulting face parameters should stay close across runs.
2. **Introduce a pronounced head turn next**: Once translation and uniform scaling behave consistently, test a sample with a clear head rotation. At that stage, any asymmetry in the brows and eyes can stem from occlusion and perspective distortion.

If the test subject, facial expression, and camera angle all change at once from the beginning, pinpointing which pipeline stage caused a poor likeness becomes significantly harder.
