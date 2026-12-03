---
title: "Why does doubling a damage multiplier barely move the health bar?"
subtitle: "The requested health change, scaled damage and actual clamped delta can all have different values."
kind: "课程对读"
group: "ActionRoguelike · 调试工具"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "UE console variable DamageMultiplier ActualDelta health clamp damage tuning"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Damage multiplier and default", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAttributeComponent.cpp#L6-L10"}, {"label": "Applying the multiplier, clamp and notifications", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAttributeComponent.cpp#L28-L65"}, {"label": "Independent AI spawn switch", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L65-L83"}, {"label": "Tom Looman's public course outline", "url": "https://tomlooman.com/courses/unrealengine-cpp/"}]
---

A training target with five health left loses only five points even after the damage multiplier is doubled. That observation alone cannot tell you whether the multiplier worked. Record the request, the scaled change, and the actual change separately.

## Which number does the health bar receive?

The multiplier defaults to one. Only negative health changes are scaled. The component clamps the resulting health to zero through maximum health, then computes `ActualDelta` as new health minus old health. At five health, requesting −10 with a multiplier of two produces a requested loss of 20 but an actual delta of −5. A healing request of +10 bypasses the negative branch. The authority updates health and checks the actual change when notifying listeners and handling death. [Damage multiplier and default](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAttributeComponent.cpp#L6-L10) · [Applying the multiplier, clamp and notifications](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAttributeComponent.cpp#L28-L65)

The learning implementation calls its rage-change path before checking `CanBeDamaged`. Observe rage separately if that would confuse a health-only test. The game's independent periodic spawning switch can reduce interference from new enemies, although it leaves existing ones in the level. [Applying the multiplier, clamp and notifications](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAttributeComponent.cpp#L28-L65) · [Independent AI spawn switch](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L65-L83)

## Change one variable at a time

Repeat the same negative input from a high initial health at multipliers one and two. Then repeat from five health. The first pair exposes scaling and the second exposes clamping. If the feedback number disagrees with the health bar, identify whether the HUD is displaying requested damage or actual delta and which network role produced it.

## Where to follow along

Lecture 15, lesson 3 covers the damage sign convention at 17:24. Lecture 13, lesson 5 covers hit feedback at 03:16. The source links point to Shuyang Xing’s learning commit `be43c84`.
