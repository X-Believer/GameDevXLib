---
title: "Target First, Task Later: How Does Aura Catch the Click?"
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

When a player clicks the ground in Aura, an ability task sends the mouse hit as target data to the server, which needs that cast's location before continuing. If the packet arrives before the server task starts, a listener that only waits for future notifications can sit waiting indefinitely.

Two successive casts can share the same ability spec, while a prediction key distinguishes each activation. Checking why a click's coordinates were missed therefore starts with the cache entry for that specific activation. Below is how listener-first and data-first orderings work, converge on one callback, and get tested without relying on network timing.

<span id="the-listener-is-ready-first" aria-hidden="true"></span>
## Listener Ready First and Cache Probe

For an actor that is not locally controlled, the task binds the target-data delegate using the spec handle and activation prediction key, then calls `CallReplicatedTargetDataDelegatesIfSet`. When the cache is empty, no delegate fires, and the task records that it is waiting on remote player data so the existing binding can handle a later arrival. [Binding the delegate and checking for cached data](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L14-L32)

<span id="the-data-is-ready-first" aria-hidden="true"></span>
## Data Ready First and Shared Callback

In the reverse ordering, the target data is already cached before the task activates. The task still binds the delegate, and the cache check immediately invokes it with the stored data, avoiding a waiting state.

Both orderings converge on the same callback. It consumes the cached data for that spec and activation key, checks whether task delegates should still broadcast, and forwards the data to its listeners. Consuming that entry ends the lifecycle of that pending payload, leaving the next activation to use its own key and data. [Binding the delegate and checking for cached data](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L14-L32) · [Consuming and broadcasting the target data](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L60-L68)

![Two timelines start with delegate binding or data caching and converge on consumption and broadcast.](/labs/archive-figures/aura-target-arrival-order-en.svg)

<span id="verify-both-orders-deliberately" aria-hidden="true"></span>
## Deliberate Timing Checks and Lesson Pointers

To test both orderings without relying on network jitter, give a test double two operations—deliver target data and register its receiver—and run them in both orders. Record the ground coordinates and callback count for each activation; each should receive its data once. Then add another payload under a different activation key and verify that it does not wake the original listener.

If only listener-first passes, revisit the cache check right after registration. This exercise checks the timing contract first, making it practical to compare against real client logs in PIE afterward. In Ability Tasks, lesson 5 covers ordering around 02:10–05:29 (captions through 06:09), and lesson 7 revisits the cache, callback, and consumption near 04:04, 06:57, and 09:09 (through 16:11). [Instructor's lesson 7 receive-target-data commit](https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/04b42850529345f1d8a59b0ad4b59887852a8130)
