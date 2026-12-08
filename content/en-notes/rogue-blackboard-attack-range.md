---
title: "Why the Attackable Flag in a Behavior Tree Can Stay True After the Target Vanishes"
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

Consider a Rogue enemy lined up to attack a player standing right in front of it. If you move the player behind a wall, the behavior tree service still holds a target reference, even though it loses line of sight on that tick. Remove the player from the scene altogether, however, and the service no longer has a target object to measure. When debugging this mismatch, log `TargetActor` alongside the attack-range boolean for both scenarios, and track the actual execution of the attack task separately. When the task aborts because the actor becomes invalid, the blackboard can still retain the range result from the previous evaluation.

<span id="lost-sight-and-lost-target-take-different-paths" aria-hidden="true"></span>

## Valid Targets and Null Targets Follow Different Execution Paths

On every update, the service begins by reading `TargetActor`. Only after obtaining a valid target, controller, and pawn does it evaluate distance and visibility. It writes `true` to the blackboard when the distance is at most 2000 units—a visible target at exactly 2000 units passes—and `LineOfSightTo` succeeds; if either check fails, it writes `false`. Because this single boolean combines two separate criteria, recording line-of-sight results alongside distance measurements helps prevent misdiagnosis when tuning the range threshold. [Reading the target and writing the range result](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueBTService_CheckAttackRange.cpp#L9-L32)

When `TargetActor` is null, the service skips that entire calculation block and leaves the existing boolean untouched on that invocation. Whether this stale value continues to drive behavior depends on the tree's decorators and any other nodes writing to the blackboard. If the service is expected to represent current attack eligibility accurately, it can explicitly clear the key whenever the target or pawn is unavailable. Since other systems—such as sight perception or damage events—can also modify the target actor, all writers need to be inspected together to ensure their contracts align. [Reading the target and writing the range result](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueBTService_CheckAttackRange.cpp#L9-L32) [Other sources of AI target changes](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L79-L99)

<span id="start-with-a-known-true-value" aria-hidden="true"></span>

## Reproducing the Transition from True to Null

Testing a level that starts with no target often conceals this stale-value behavior, as the flag never transitions from an active state. Instead, place a visible target inside the 2000-unit threshold first and verify that the blackboard key turns `true`. Next, remove the target from the scene and observe the following service tick. Contrasting this with moving a still-valid target behind a wall makes the difference clear: losing sight while keeping a valid target explicitly writes `false`, whereas losing the target entirely leaves the prior `true` intact.

<span id="where-to-follow-along" aria-hidden="true"></span>

## Course Timestamps and Source Reference

You can trace these checks directly in the course material: Lecture 10, lesson 3 covers the range check at 15:33 and the sight condition at 22:36, while Lecture 13, lesson 4 examines the target check at 04:14. The corresponding code can be referenced in Shuyang Xing’s learning commit `be43c84`.
