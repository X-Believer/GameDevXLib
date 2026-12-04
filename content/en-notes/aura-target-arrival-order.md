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

A remote task that only subscribes to future target-data notifications can wait forever for a click that has already arrived. Swap the two events on paper before trying to reproduce a lucky ordering in a networked PIE session.

In Aura, the controlling player clicks the ground. The local ability task sends the hit information, including the position, through the ability system to the server. The server-side task needs data for that activation to continue the cast. Imagine two successive casts at different locations. They may share an ability spec, but each cast must use its own ground hit. The code combines the spec handle with a prediction key to identify the activation. When one click seems to disappear, establish whether the server already cached data for that activation before inspecting when the task bound its callback.

## The listener is ready first

For an actor that is not locally controlled, the task binds the target-data delegate using the spec handle and activation prediction key. Then it calls `CallReplicatedTargetDataDelegatesIfSet`. If the cache is empty, no delegate fires, and the task calls `SetWaitingOnRemotePlayerData()`. The existing binding can now handle a subsequent arrival. [Binding the delegate and checking for cached data](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L14-L32)

## The data is ready first

Suppose the data is cached before task activation. The task still binds the delegate, but the cache check immediately invokes it with the stored data. No waiting is necessary. Both orderings reach the same callback. It consumes the cached data for that spec and activation key, checks whether task delegates should still broadcast, and forwards the data to its listeners. Consuming this entry leaves the next activation free to use its own key and payload. [Binding the delegate and checking for cached data](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L14-L32) · [Consuming and broadcasting the target data](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L60-L68)

## Verify both orders deliberately

Give a test double two operations: deliver target data and register its receiver. Run both orderings. For each activation, record the ground coordinates and callback count; each should receive its data exactly once. Add another payload under a different activation key and check that it does not wake the original listener. If only listener-first works, revisit the cache check immediately following registration. Then compare the results with logs from real PIE clients.

In *Ability Tasks*, lesson 5 discusses ordering around 02:10–05:29 (captions through 06:09). Lesson 7 revisits the cache, callback and consumption near 04:04, 06:57 and 09:09 (through 16:11). [Instructor's lesson 7 receive-target-data commit](https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/04b42850529345f1d8a59b0ad4b59887852a8130)
