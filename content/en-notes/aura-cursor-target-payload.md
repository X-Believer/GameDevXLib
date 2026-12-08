---
title: "What Does Aura Actually Send to the Server When a Player Clicks?"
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

When a player clicks the ground in a top-down action RPG, they expect immediate feedback, yet the server has no cursor on the player's screen. In Aura, a course project built with Unreal's Gameplay Ability System (GAS), an ability that relies on a cursor position must turn a local click into data that can be associated with a cast. The machine holding the mouse can run a level collision query, while the side resolving the ability needs target data indicating which location or actor to consider; separating query and cast identity clarifies why the payload carries both position and activation context.

<span id="why-put-one-hit-inside-a-target-data-handle" aria-hidden="true"></span>

## Why Wrap a Single Cursor Hit in a Target Data Handle

On the locally controlled client, the ability task retrieves the player controller from the ability's actor info and traces under the cursor on the project's `ECC_Target` channel. It places the resulting `FHitResult` into an `FGameplayAbilityTargetData_SingleTargetHit` and adds that entry to an `FGameplayAbilityTargetDataHandle`. Even when one click yields a single hit, downstream ability logic can consume the standard target-data interface; when a spell lands somewhere unexpected, inspecting what the collision query hit comes before investigating delivery. [Sampling the cursor and sending target data](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L34-L58)

Consider placing the cursor near an enemy's feet where the floor and enemy react differently to the targeting channel. The query determines which component the trace reached, while packaging simply hands that result to the ability. If client and server log the same `ImpactPoint` yet the design calls for selecting the enemy, check the trace channel or selection rules; if the local result looks right but the server never consumes the data, trace sending and receiving for that activation.

<span id="how-can-the-server-tell-two-casts-apart" aria-hidden="true"></span>

## Distinguishing Repeated Casts and Broadcasting Locally

When sending the target data, the client also passes the ability spec handle and the activation prediction key. The spec handle identifies which granted ability is involved, while the activation key lets the receiver match the payload to a specific cast. The call first opens an `FScopedPredictionWindow` and passes the ASC's current scoped prediction key as the final argument; keeping those two prediction arguments distinct helps when reading the code, since the receiver looks up data using the spec handle and activation prediction key. [Sampling the cursor and sending target data](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L34-L58) Once data is sent, the local task checks `ShouldBroadcastAbilityTaskDelegates()` before broadcasting the hit to its local listeners. [Shuyang Xing's chapter commit](https://github.com/X-Believer/GAS_Learning_Aura/commit/387489903c7e1df22da534d2edc35bbcc8740046)

<span id="test-sampling-and-delivery-separately" aria-hidden="true"></span>

## Testing Cursor Sampling and Payload Delivery Separately

To verify behavior, place two distinguishable floor pieces in the level and click each one, recording the activation key, hit component, and `ImpactPoint` and matching them against the corresponding server callback. Then try clicking empty space: in this learner implementation, the code continues packaging after the cursor query without checking the query's return value to filter out invalid hits. If a spell requires valid ground, determine which layer enforces that rule, since delivering a click and accepting its location are separate outcomes to test.

In the English captions for Ability Tasks, lesson 6 (running to 13:42), packaging the hit appears around 03:43, the spec handle at 06:12, and delegate adjustments at 10:26, with the instructor's lesson commit and the learner's chapter commit listed separately in the sources.
