---
title: "Why does an enemy that just spotted one player suddenly turn toward another?"
subtitle: "Sight and damage callbacks write the same TargetActor key, but only one of them sends the spotted indicator."
kind: "课程对读"
group: "ActionRoguelike · AI 感知"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "UE AI perception damage event TargetActor blackboard aggro focus target priority"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Binding perception and attribute events", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L32-L48"}, {"label": "Blackboard writes and the spotted indicator", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L79-L119"}, {"label": "Tom Looman's public course outline", "url": "https://tomlooman.com/courses/unrealengine-cpp/"}]
---

An enemy sees player A while player B damages it from the side. Who should it chase? First reproduce what the current implementation does, then decide whether distance, accumulated threat or cooperative tactics should change the rule.

## Two events write the same key

After component initialization, the character subscribes to pawn sightings and health changes. Sight updates the blackboard when the observed pawn differs from the current target and multicasts the spotted indicator. The damage path requires a negative health delta and a non-null instigator other than the character itself, then writes that instigator to `TargetActor`. Healing does not retarget the enemy. Repeated sightings of its current target do not repeatedly emit the sight notification. [Binding perception and attribute events](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L32-L48) · [Blackboard writes and the spotted indicator](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L79-L119)

Neither path establishes a minimum lock duration or ranks targets by accumulated damage. Valid later writes can replace a previous choice. Since the spotted indicator comes from sight, a damage-driven target change can legitimately happen without that icon. Compare the blackboard and presentation independently. [Blackboard writes and the spotted indicator](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L79-L119)

## Record a two-player sequence

Have the AI spot A, take damage from B, then receive another sight event for A. Log each callback's timestamp, source, old target and new target. If pursuit should be more stable, use that timeline to evaluate a minimum lock, time since last sight, or damage priority. Enlarging the view radius alone does not define that decision.

## Where to follow along

Lecture 11, lesson 3 covers recording a target at 09:34. Lecture 13, lesson 2 covers the damage response at 02:21. The source links point to Shuyang Xing’s learning commit `be43c84`.
