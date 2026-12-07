---
title: "Why Might the AI Still Fail to Resume Chasing After the Hit Animation Ends?"
subtitle: "Follow the hit-reaction tag count into the AI blackboard and movement component before changing the animation."
kind: "课程对读"
group: "Aura · Enemy AI"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura AI HitReacting Gameplay Tag blackboard MaxWalkSpeed behavior tree stun"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label": "Blackboard initialization on possession", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraEnemy.cpp#L43-L55"}, {"label": "Tag notifications, movement speed and the blackboard", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraEnemy.cpp#L129-L147"}, {"label": "Instructor's commit for lesson 2", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/69fb31e7aec5ec6ebf48862f5db853924315c139"}, {"label": "Instructor's commit for lesson 7", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/21fd0e3683f1f95eaec008eb6dd47d6273f38e88"}, {"label": "Shuyang Xing's chapter commit", "url": "https://github.com/X-Believer/GAS_Learning_Aura/commit/742e879fb23e9e18f7c463e2b022982c20c58814"}]
---

The hit animation has finished playing, yet the enemy remains rooted in place instead of resuming its chase. When this happens, tweaking the animation playback rate right away makes it difficult to tell whether the pawn simply cannot move its legs or whether the behavior tree never asked it to chase in the first place. In Aura, the first step is to watch three values before touching animation speeds: the hit-reaction tag count, the blackboard's `HitReacting` key, and the movement component's maximum walk speed.



## One Tag Count Feeds Two Decisions

Animation playback, movement restriction, and AI decision-making all consume the same underlying state, so seeing a hit animation finish by itself tells you neither the current walk speed nor the value the behavior tree can read.

In Aura's setup, when the controller possesses the enemy, it initializes the blackboard with `HitReacting` set to false. The enemy then registers a listener for the hit-reaction tag being added or removed. Whenever that count changes, the callback sets `bHitReacting` based on `NewCount > 0`, switches the movement component's maximum walk speed between zero and `BaseWalkSpeed`, and updates the blackboard boolean whenever both the controller and blackboard are valid. [Blackboard initialization on possession](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraEnemy.cpp#L43-L55) · [Tag notifications, movement speed and the blackboard](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraEnemy.cpp#L129-L147) Because this single callback drives both movement limits and blackboard state, animation, locomotion, and behavior tree evaluation can respond to the exact same source of truth.



## Separate Overlapping Reasons to Stop

When an enemy stays frozen after a hit reaction ends, overlapping control effects can easily mask the real bottleneck. To cleanly separate a tree that never selected the chase task from a selected task whose pawn cannot move, run a two-step isolation check:

1. **Test a single hit in isolation**: Trigger a hit reaction's entry and exit with no other movement restrictions active, recording how the tag count, blackboard `HitReacting`, and maximum walk speed change across the lifecycle.
2. **Repeat under a second control effect**: Run the same hit sequence while another control state is active, checking whether an independent rule still holds the pawn in place after the hit-reaction tag is removed.
3. **Branch based on the three values**: If walk speed recovers to `BaseWalkSpeed` but the enemy never chooses to chase, inspect the behavior tree's conditions and blackboard updates; if the blackboard key is right and the tree selects the chase behavior while walk speed stays at zero, track down the other writers modifying movement speed.

For code and lecture reference, the relevant setup appears in the Enemy AI captions in lesson 2 around 11:58 for blackboard initialization (ending at 15:41), and in lesson 7 around 05:41 for the hit-reaction condition (ending at 18:38). Keep in mind that Aura also includes a separate stun state, so check how those two writers interact before deciding which callback to adjust in your own project.
