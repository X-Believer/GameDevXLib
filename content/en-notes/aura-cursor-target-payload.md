---
title: "What exactly does Aura send to the server when a player clicks?"
subtitle: "Trace one cursor hit from the local player controller to target data associated with a particular ability activation."
kind: "课程对读"
group: "Aura · Ability Tasks"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura GAS FHitResult ECC_Target target data FScopedPredictionWindow SpecHandle activation prediction key"
status: "课程字幕与个人实现对读"
related: ["aura-target-arrival-order"]
sources: [{"label": "Sampling the cursor and sending target data", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L34-L58"}, {"label": "Shuyang Xing's chapter commit", "url": "https://github.com/X-Believer/GAS_Learning_Aura/commit/387489903c7e1df22da534d2edc35bbcc8740046"}, {"label": "Instructor's commit for lesson 6", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/a8c571f5206ab765263a79d31593764ce811739a"}]
---

Clicking the ground can trigger immediate local feedback. The server has no cursor on the player's screen. The ability task has to turn that click into data it can associate with one cast.

Aura is the course project for a top-down action RPG built with Unreal’s Gameplay Ability System, or GAS. This chapter looks at an ability that needs a cursor position. The machine with the mouse can run a collision query in the level. The machine resolving the ability needs a target payload that tells it which position or actor to consider. Separating those jobs explains why the data carries both a location and the identity of an activation.

## Why put one hit inside a target data handle?

On the locally controlled player, the task gets the player controller from the ability's actor info and traces under the cursor on the project's `ECC_Target` channel. It puts the `FHitResult` in `FGameplayAbilityTargetData_SingleTargetHit`, then adds that entry to an `FGameplayAbilityTargetDataHandle`. The ability can consume the standard target-data interface even though this click contributes just one hit. If a spell lands in the wrong place, inspect what the collision query hit before investigating transmission. [Sampling the cursor and sending target data](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L34-L58)

Imagine a cursor placed near an enemy’s feet, where the floor and the enemy respond differently to the targeting channel. The query decides which component the ray reached. Packaging passes along that result. If the client and server logged the same impact point but the design calls for selecting the enemy, inspect the trace or selection rules. If the local result is sound and the server never consumed it, follow the send and receive associated with that activation.

## How can the server tell two casts apart?

The client sends the ability spec handle and the activation prediction key. The handle identifies the granted ability; the activation key identifies this cast. There is a second key in the same call. The task first opens an `FScopedPredictionWindow` and passes the ASC's current scoped prediction key as the last argument. The receiver looks up the data using the **spec handle and activation prediction key**. After sending, the local task checks `ShouldBroadcastAbilityTaskDelegates()` before broadcasting to its own listeners. [Sampling the cursor and sending target data](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L34-L58) · [Shuyang Xing's chapter commit](https://github.com/X-Believer/GAS_Learning_Aura/commit/387489903c7e1df22da534d2edc35bbcc8740046)

## Test sampling and delivery separately

Click two distinguishable floor pieces and record the activation key, hit component and `ImpactPoint`. Match each observation to the corresponding server callback. Then click empty space. This implementation packages the result without checking the cursor query's return value. If the spell requires valid ground, identify where that rule is enforced. Delivering a click and accepting its location are separate test outcomes.

In the English captions for *Ability Tasks*, lesson 6, see 03:43 for packaging the hit, 06:12 for the spec handle and 10:26 for the delegate. The captions end at 13:42. The sources distinguish the instructor's lesson commit from the learner's chapter commit.
