---
title: "How Does a Material Fade a Hit Flash on Its Own After a Single Parameter Write?"
subtitle: "A hit event writes one timestamp to the material; the material can derive how far the flash has progressed."
kind: "课程对读"
group: "ActionRoguelike · 材质反馈"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "UE material scalar parameter TimeToHit hit flash damage event world time visual feedback"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Player hit timestamp", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueCharacter.cpp#L132-L145"}, {"label": "Training dummy material parameter", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueTargetDummy.cpp#L30-L36"}, {"label": "AI character material timestamp", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L43-L60"}, {"label": "Tom Looman's public course outline", "url": "https://tomlooman.com/courses/unrealengine-cpp/"}]
---

Implementing a hit-flash effect does not require the player character, training dummy, or enemies to manually update material brightness on every frame tick. Instead, each actor can pass the timestamp of its most recent hit to the material once upon impact, allowing the material itself to calculate the elapsed time and fade the flash out.

<span id="how-can-one-event-drive-a-short-flash" aria-hidden="true"></span>

## Driving Self-Fading Flashes with a Single Timestamp

The C++ trigger relies on a strict condition: only when the health delta is negative does the code write the current world time into a named scalar parameter on the material. In this setup, the training dummy writes directly to `TimeToHit`, whereas the player and enemy characters look up their respective configured parameter names.

Once the timestamp is stored, the material subtracts that last-hit time from its own current time to measure the elapsed duration, then maps that difference over a target fade window. Keep in mind that the fade curve described here is meant to illustrate the underlying math; the source evidence for this breakdown comes strictly from the C++ write calls and course captions, rather than reverse-engineering the binary material graph. [Player hit timestamp](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueCharacter.cpp#L132-L145) [Training dummy material parameter](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueTargetDummy.cpp#L30-L36) [AI character material timestamp](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L43-L60)

Because a subsequent hit simply overwrites the stored timestamp, rapid follow-up attacks naturally restart the flash from full intensity rather than stacking brightness. If a design calls for multi-hit combos to glow brighter than a single strike, the code would need to supply a separate intensity or accumulation parameter. When debugging the effect, you also need to verify that the material's current time and the world time passed from C++ rely on the exact same clock basis.

<span id="test-three-inputs" aria-hidden="true"></span>

## Isolating Unlit Meshes with Three Test Inputs

To verify whether a broken flash stems from gameplay logic or material setup, run a sequence of three distinct inputs while logging every parameter write and its recorded value:

1. **Single damage:** Produces a negative health delta and triggers one timestamp write.
2. **Single heal:** Produces a positive delta, which should bypass the write branch entirely.
3. **Two closely spaced hits:** Triggers two separate writes that record distinct timestamps.

If the logs confirm that the writes and timestamps are firing properly, yet one specific enemy type remains unlit on impact, check the scalar parameter name assigned to that mesh's material before tweaking any color blending or fade math.

<span id="where-to-follow-along" aria-hidden="true"></span>

## Course Timestamps and Source Reference

To trace these implementation details directly against the original lessons and repository, refer to Shuyang Xing's learning commit `be43c84` alongside the following video timestamps:

* **Hit-time parameter setup:** Lecture 8, lesson 3 at 05:40.
* **Parameter name verification:** Lecture 13, lesson 5 at 03:16.
