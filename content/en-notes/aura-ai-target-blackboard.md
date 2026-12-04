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

An enemy is following the nearest player when that player leaves the scene. On the next service tick the behavior tree needs to know whether it still has a target and, if it does, how far away it is. A distance left over from the previous tick can send the tree down the wrong branch.

The character here is an AI-controlled unit in Aura. A behavior tree service periodically updates the target and distance, and the blackboard holds those values for the branches that run afterward. The service first checks the unit’s own Actor Tag to decide whether to look for players or enemies. Leave one player in front of an enemy, wait for a scan, remove the player, and wait for the next scan. Record the object and number written on both ticks. The maximum floating-point value in the second scan indicates there was no distance to measure. A branch that checks pursuit distance should first establish that the blackboard still contains a valid target.

## Two results from one scan

The service checks the owning pawn's **Actor Tag**. A pawn tagged Player looks for Enemy actors; otherwise the service looks for Player actors. These are actor tags used by `GetAllActorsWithTag`. Each scan begins with `ClosestActor = nullptr` and `ClosestDistance = TNumericLimits<float>::Max()`. When it finds a valid, strictly closer candidate, it replaces both values. It writes both blackboard keys even if it found nobody. The maximum float is an initialization sentinel; the object key tells the tree whether there is anything to follow. [Nearest actor selection and both blackboard writes](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AI/BTService_FindNearestPlayer.cpp#L9-L37)

## What can two targets reveal?

Place two targets and swap their positions. The reported distance should belong to the actor stored in the object key. Remove both and inspect the no-target branch. Then try two equidistant actors. The strictly-less-than comparison keeps the first candidate visited. A game that should retain its current target until another is noticeably closer needs its own switching threshold or tie-break rule.

In *Enemy AI*, look at the service in lesson 3 near 05:25, the keys in lesson 4 near 05:38, and the target-distance pair in lesson 5 near 07:52. The English captions end at 15:34, 16:12 and 15:58. The switching threshold is a suggested extension.
