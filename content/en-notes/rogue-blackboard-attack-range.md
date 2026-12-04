---
title: "The target is gone. Why can a behaviour tree still report that it can attack?"
subtitle: "Trace the distance and line-of-sight test, including the branch that leaves the previous blackboard result untouched."
kind: "课程对读"
group: "ActionRoguelike · 行为树"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "UE AI blackboard behavior tree service LineOfSightTo attack range TargetActor"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Reading the target and writing the range result", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueBTService_CheckAttackRange.cpp#L9-L32"}, {"label": "Other sources of AI target changes", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L79-L99"}, {"label": "Tom Looman's public course outline", "url": "https://tomlooman.com/courses/unrealengine-cpp/"}]
---

An enemy behind a wall correctly holds its ground. An enemy that has lost its target might still think it can attack. Watch the target object and the in-range boolean together to distinguish perception, condition evaluation and task execution.

In the Rogue combat sample, a behavior tree service periodically updates a blackboard shared by later nodes. Here `TargetActor` gives the service an object to measure, and the attack-range Boolean records the outcome for the attack branch. Trace blackboard writes and attack execution separately. When the target is removed, the attack task might already exit because it has no actor. The blackboard trace still needs to show whether the service overwrote its previous range result.

## Lost sight and lost target take different paths

The service reads `TargetActor`. With a target, controller and pawn, it tests whether the distance is at most 2000 and `LineOfSightTo` succeeds. A visible target exactly 2000 units away passes. Either failed test writes false. Record line of sight alongside distance when tuning the threshold because the resulting boolean combines them. [Reading the target and writing the range result](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueBTService_CheckAttackRange.cpp#L9-L32)

A null target skips that calculation entirely. This invocation leaves the previous boolean untouched. Whether that stale value affects behavior depends on the tree decorators and other writers. If the service is responsible for describing current attack eligibility, it could explicitly clear the key when the target or pawn is unavailable. Other code can also set the target after sight or damage events, so inspect their contracts together. [Reading the target and writing the range result](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueBTService_CheckAttackRange.cpp#L9-L32) · [Other sources of AI target changes](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L79-L99)

## Start with a known true value

Place a visible target inside the threshold. Confirm the key becomes true, remove the target and watch the next tick. Compare that with moving a still-valid target behind a wall, which explicitly writes false. Starting the level with no target can conceal the stale-value transition.

## Where to follow along

Lecture 10, lesson 3 covers range at 15:33 and sight at 22:36. Lecture 13, lesson 4 checks the target at 04:14. The source links point to Shuyang Xing’s learning commit `be43c84`.
