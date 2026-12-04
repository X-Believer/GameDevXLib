---
title: "How does Aura preserve a click when the target data arrives before the ability task exists?"
subtitle: "Two timelines explain why a task binds a delegate, checks the cache, and consumes the data as separate steps."
kind: "课程对读"
group: "Aura · Ability Tasks"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura GAS target data cache AbilityTargetDataSetDelegate activation prediction key remote task"
status: "课程字幕与个人实现对读"
related: ["aura-cursor-target-payload"]
sources: [{"label": "Binding the delegate and checking for cached data", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L14-L32"}, {"label": "Consuming and broadcasting the target data", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L60-L68"}, {"label": "Shuyang Xing's chapter commit", "url": "https://github.com/X-Believer/GAS_Learning_Aura/commit/387489903c7e1df22da534d2edc35bbcc8740046"}, {"label": "Instructor's lesson 7 receive-target-data commit", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/04b42850529345f1d8a59b0ad4b59887852a8130"}]
---

When a player clicks the ground in Aura, an ability task sends the mouse hit to the server. The server needs that cast’s location before it can continue. If the packet arrives ahead of the server task, a listener that only waits for future notifications can sit there indefinitely.

Two successive casts can use the same ability spec. A prediction key distinguishes each activation, so check for the expected coordinates under that activation’s cache entry. The timelines below swap the order of registration and arrival.

## The listener is ready first

For an actor that is not locally controlled, the task binds the target-data delegate using the spec handle and activation prediction key. Then it calls `CallReplicatedTargetDataDelegatesIfSet`. If the cache is empty, no delegate fires, and the task calls `SetWaitingOnRemotePlayerData()`. The existing binding can now handle a subsequent arrival. [Binding the delegate and checking for cached data](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L14-L32)

## The data is ready first

Suppose the data is cached before task activation. The task still binds the delegate, but the cache check immediately invokes it with the stored data. No waiting is necessary. Both orderings reach the same callback. It consumes the cached data for that spec and activation key, checks whether task delegates should still broadcast, and forwards the data to its listeners. Consuming this entry leaves the next activation free to use its own key and payload. [Binding the delegate and checking for cached data](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L14-L32) · [Consuming and broadcasting the target data](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L60-L68)

![Two timelines start with delegate binding or data caching and converge on consumption and broadcast.](/labs/archive-figures/aura-target-arrival-order-en.svg)

*Original flow diagram. Both paths refer to the same activation and end at the same callback. Arrows show operation order.*

## Verify both orders deliberately

Give a test double two operations: deliver target data and register its receiver. Run both orderings. For each activation, record the ground coordinates and callback count; each should receive its data exactly once. Add another payload under a different activation key and check that it does not wake the original listener. If only listener-first works, revisit the cache check immediately following registration. Then compare the results with logs from real PIE clients.

In *Ability Tasks*, lesson 5 discusses ordering around 02:10–05:29 (captions through 06:09). Lesson 7 revisits the cache, callback and consumption near 04:04, 06:57 and 09:09 (through 16:11). [Instructor's lesson 7 receive-target-data commit](https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/04b42850529345f1d8a59b0ad4b59887852a8130)
