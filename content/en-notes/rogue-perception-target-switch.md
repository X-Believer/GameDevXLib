---
title: "Why Does an Enemy Suddenly Switch to Another Player Right After Spotting One?"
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

<span id="two-events-write-the-same-key" aria-hidden="true"></span>

## Two Write Paths to One Target Key and Their Feedback Boundaries

After component initialization, the character subscribes to pawn sightings and health changes. Sight updates the blackboard when the observed pawn differs from the current target and multicasts the spotted indicator, while repeated sightings of its current target do not repeatedly emit the sight notification. [Binding perception and attribute events](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L32-L48) The damage path requires a negative health delta and a non-null instigator other than the character itself, then writes that instigator to `TargetActor`, whereas healing does not retarget the enemy. [Blackboard writes and the spotted indicator](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L79-L119)

Neither path establishes a minimum lock duration or ranks targets by accumulated damage, so valid later writes can replace a previous choice. Since the spotted indicator comes from sight, a damage-driven target change can legitimately happen without that icon, meaning you should compare the blackboard and presentation independently. [Blackboard writes and the spotted indicator](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L79-L119)

<span id="record-a-two-player-sequence" aria-hidden="true"></span>

## Two-Player Baiting Sequence and Source Anchors

In a hypothetical two-player sequence, have the AI spot A, take damage from B, then receive another sight event for A, logging each callback's timestamp, source, old target and new target. If pursuit should be more stable, use that timeline to evaluate a minimum lock, time since last sight, or damage priority rather than enlarging the view radius alone to define that decision.

<span id="where-to-follow-along" aria-hidden="true"></span>

## Course and Source References

For cross-checking, Lecture 11, lesson 3 covers recording a target at 09:34 and Lecture 13, lesson 2 covers the damage response at 02:21, with source links pointing to Shuyang Xing’s learning commit `be43c84`.
