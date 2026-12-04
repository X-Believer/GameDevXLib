---
title: "What distance should the AI blackboard report after its target leaves?"
subtitle: "A behavior tree service samples the nearest actor and its distance together. Follow the values it writes when its candidate list is empty."
kind: "课程对读"
group: "Aura · Enemy AI"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura AI Blackboard behavior tree service nearest actor distance Actor Tags empty set"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label": "Nearest actor selection and both blackboard writes", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AI/BTService_FindNearestPlayer.cpp#L9-L37"}, {"label": "Instructor's commit for lesson 3", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/872a4f3a522f777f461a43a9278f2122d6b31eb6"}, {"label": "Instructor's commit for lesson 4", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/e3977debe6e2534de5d5dce0e418d03ed266da7b"}, {"label": "Instructor's commit for lesson 5", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/8074bea04bfc0151fab17b9c584671ae41c430d4"}, {"label": "Shuyang Xing's chapter commit", "url": "https://github.com/X-Believer/GAS_Learning_Aura/commit/742e879fb23e9e18f7c463e2b022982c20c58814"}]
---

An enemy in Aura is pursuing the last player. The player leaves, and the behavior tree service runs another scan. It writes a target and a distance to the blackboard for later nodes. Check that the enemy’s faction tag sends the scan after players, then compare two scans across the departure. The maximum floating-point value marks an empty scan. A branch comparing distance should first check that there is still an actor to measure.

## Two results from one scan

The service checks the owning pawn's **Actor Tag**. A pawn tagged Player looks for Enemy actors; otherwise the service looks for Player actors. These are actor tags used by `GetAllActorsWithTag`. Each scan begins with `ClosestActor = nullptr` and `ClosestDistance = TNumericLimits<float>::Max()`. When it finds a valid, strictly closer candidate, it replaces both values. It writes both blackboard keys even if it found nobody. The maximum float is an initialization sentinel; the object key tells the tree whether there is anything to follow. [Nearest actor selection and both blackboard writes](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AI/BTService_FindNearestPlayer.cpp#L9-L37)

## What can two targets reveal?

Place two targets and swap their positions. The reported distance should belong to the actor stored in the object key. Remove both and inspect the no-target branch. Then try two equidistant actors. The strictly-less-than comparison keeps the first candidate visited. A game that should retain its current target until another is noticeably closer needs its own switching threshold or tie-break rule.

In *Enemy AI*, look at the service in lesson 3 near 05:25, the keys in lesson 4 near 05:38, and the target-distance pair in lesson 5 near 07:52. The English captions end at 15:34, 16:12 and 15:58. The switching threshold is a suggested extension.
