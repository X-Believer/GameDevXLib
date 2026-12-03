---
title: "How can a material fade a hit flash from a single parameter update?"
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

The player, training dummy and enemy each supply the time of their most recent hit to a material. That lets the material compute elapsed time without the character setting a new brightness value on every tick.

## How can one event drive a short flash?

On a negative health delta, code writes world time to a named scalar parameter. The dummy uses `TimeToHit` directly; the characters use their configured parameter names. A material can subtract the last-hit time from its current time and use the difference to fade over a chosen duration. That curve illustrates the mechanism. The source evidence here is the C++ write and course captions; the exact material graph is not established. [Player hit timestamp](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueCharacter.cpp#L132-L145) · [Training dummy material parameter](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueTargetDummy.cpp#L30-L36) · [AI character material timestamp](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L43-L60)

A second hit replaces the timestamp, restarting a time-based flash. An accumulating flash would need an additional intensity or accumulated value. Check that the material's current time and the world time supplied by code share the same clock basis.

## Test three inputs

Apply damage once, heal once, then apply two closely spaced hits. Log each write and its timestamp. Healing should bypass this branch; the pair of hits should produce distinct timestamps. If the values are correct and only one enemy stays dark, confirm the material parameter on that mesh before adjusting the fade.

## Where to follow along

Lecture 8, lesson 3 introduces the hit-time parameter at 05:40. Lecture 13, lesson 5 checks the parameter name at 03:16. The source links point to Shuyang Xing’s learning commit `be43c84`.
