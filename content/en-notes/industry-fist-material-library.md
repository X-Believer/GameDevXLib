---
title: "How F.I.S.T.: Forged In Shadow Torch Makes Different Pipes Belong to the Same City"
subtitle: "Starting with the UE4 layered materials discussed by Zhang Tao, we use three props to break down the concepts of \"using the same metal\" and \"repeating the same surface\"."
kind: "开发者访谈"
group: "Unreal Engine · 钛核网络"
year: "2021"
categories: ["industry", "engine"]
sourceAuthors: ["Brian Crecente"]
interviewees: ["张弢"]
keywords: "Shadow Torch City FIST Titanium Core Layered Materials Material Functions Texture Mask Diesel Punk UE4"
status: "开发者问答中的材质案例研读"
sources: [{"label": "Epic Games · Zhang Tao answers how to create materials for diverse environments", "url": "https://www.unrealengine.com/developer-interviews/f-i-s-t-forged-in-shadow-torch-is-a-critically-praised-anthropomorphic-dieselpunk-metroidvania-game?lang=zh", "interview": {"format": "Public Interview Text", "guest": "张弢"}}]
---

In the side-view action exploration game *F.I.S.T.: Forged In Shadow Torch*, a single camera frame frequently captures the path beneath the character, the architecture rising behind it, and industrial pipes cutting across the foreground. Similar structural props also reappear across distinct districts under vastly different lighting setups. When Epic interviewed TiGames’ Zhang Tao, he explained how the art team organized these surfaces inside UE4; using an imaginary factory corridor as a testbed, we can unpack how shared materials and local masks keep a sprawling city visually cohesive.

<span id="first-lets-see-what-these-three-items-have-in-common" aria-hidden="true"></span>

## Extracting Common Ground: Unifying Metal Across Props

Picture a worn-down factory corridor containing overhead pipes, a lift door, and a corner workbench—three props that can all show bare metal where paint has chipped away. If three different artists paint each texture set from scratch, variations in how they interpret specular response could leave the scene with three clashing types of metal.

As Zhang Tao explained in the interview, TiGames avoided this by organizing core surfaces—such as metal, cloth, wood, and glass—into reusable UE4 material functions, then blending them onto individual assets using smaller texture masks. [Zhang Tao's answers regarding texture libraries and layered materials](https://www.unrealengine.com/developer-interviews/f-i-s-t-forged-in-shadow-torch-is-a-critically-praised-anthropomorphic-dieselpunk-metroidvania-game?lang=zh) Under this setup, props share the exact same underlying surface treatment while retaining local control over where the top coat wears through to reveal the base layer.

<span id="which-changes-should-be-communicated-to-the-entire-street" aria-hidden="true"></span>

## Drawing the Line: Global Tweaks vs. Local Wear

When working with shared materials, parameter tweaks often ripple across multiple linked assets at once. If you want the entire factory corridor to take on a damp, post-rain sheen, adjusting the shared metal material's roughness is a logical place to start; however, if you just want the workbench handle to look worn smooth from frequent use, it makes more sense to refine that specific asset's mask or instance parameters. The real difference comes down to the scope of the change, allowing you to weigh which approach fits the intended visual coverage.

Both edits catch the light, yet they travel completely different distances across the scene. Whenever you modify a shared material function, you need to inspect the assets across multiple scales and lighting conditions to ensure that distant pipes do not suddenly catch too much light and steal attention from the foreground.

During art reviews, splitting the verification between two roles helps keep these boundaries clear:
* **The district owner** checks whether the pipes, lift door, and workbench read as products of the same industrial plant within a single camera frame.
* **The prop artist** verifies exactly where each asset wears down to bare metal based on its physical function.

When both checks hold up, the scope of your shared library is well-calibrated—and when global updates happen later, everyone knows which local signs of wear must survive the change.

<span id="use-the-same-shot-to-verify-three-masks" aria-hidden="true"></span>

## Single-Shot Verification: Testing Three Masks in UE

To see this separation of concerns in action, you can run a straightforward validation exercise designed by this archive inside a UE test level. Place three identical base meshes side by side, assign them one shared material, and plug in three simple masks that isolate wear along the edges, the handles, and the lower bases respectively.

With the test assets in place, start by locking the scene lighting and camera exposure, then capture a baseline screenshot from a typical gameplay viewing distance. Next, adjust just a single parameter within the shared material and compare the results to verify whether all three objects retain a cohesive material identity while keeping their respective edge, handle, or base wear clearly readable. Keep in mind that material functions primarily offer a clean organizational framework, so actual GPU overhead will still need to be evaluated against your own shader compilation results and target hardware.
