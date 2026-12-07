---
title: "What Should the Distance in an AI Blackboard Be After a Target Leaves?"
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

Consider a scenario in Aura where an enemy is pursuing the last remaining player. Once the player leaves the scene, the behavior tree service runs another scan and writes both the updated target and distance to the blackboard for downstream nodes to read. To verify this behavior, first confirm that the enemy's faction tag directs the scan toward players, then compare the blackboard values from two scans taken before and after the player departs. When an empty scan finds no targets, the maximum floating-point value written to the blackboard indicates there is no measurable distance. Consequently, any branch that compares distance to decide whether to pursue must first check that a valid actor still exists to measure.

<span id="two-results-from-one-scan" aria-hidden="true"></span>

## Generating Two Paired Results from a Single Scan

In this personal C++ implementation, the service checks the owning pawn's Actor Tag to determine whether to gather candidates via `GetAllActorsWithTag`: a pawn tagged `Player` searches for `Enemy` actors, while others search for `Player` actors. Each scan initializes with `ClosestActor = nullptr` and `ClosestDistance = TNumericLimits<float>::Max()`. As it iterates through candidates, it replaces both values together only when it encounters a valid, strictly closer actor. Once the loop finishes, it writes both blackboard keys even if no candidate was found. Thus, an empty scan overwrites the blackboard with a null object and the maximum float sentinel rather than leaving stale target data behind, leaving the object key to tell the tree whether anything remains to follow. [Nearest actor selection and both blackboard writes](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AI/BTService_FindNearestPlayer.cpp#L9-L37)

<span id="what-can-two-targets-reveal" aria-hidden="true"></span>

## Testing Edge Cases and Switching Rules with Multiple Targets

Testing with multiple targets reveals far more about blackboard synchronization than a single-target chase. Place two targets in the level and swap their positions to confirm that the reported distance still belongs to the actor stored in the object key, then remove both actors to inspect whether the behavior tree cleanly enters its no-target branch. You can also place two equidistant actors to observe tie-breaking: because the comparison uses a strictly-less-than check, the service retains whichever candidate was visited first. If a game's design requires an enemy to hold onto its current target until another becomes noticeably closer, you will need to implement a dedicated switching threshold or deterministic tie-break rule, which serves here as a suggested extension rather than a built-in feature.

In the Enemy AI course material, the service appears in lesson 3 near 05:25, the blackboard keys are discussed in lesson 4 near 05:38, and the target-distance pair is brought together in lesson 5 near 07:52 (with English captions ending at 15:34, 16:12, and 15:58, respectively). These boundaries reflect a personal C++ implementation trace and do not claim that the base project includes a target hysteresis strategy.
