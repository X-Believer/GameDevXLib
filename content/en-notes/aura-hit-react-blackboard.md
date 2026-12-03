---
title: "Why might an AI still be standing still after its hit reaction ends?"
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

The hit animation has finished, but the enemy is still standing still. Watch three values before changing its playback rate: the hit-reaction tag count, the blackboard's HitReacting key, and the movement component's maximum walk speed. They distinguish a movement problem from a tree that never asked the pawn to move.

## One tag count feeds two decisions

On possession, the enemy initializes the controller's blackboard with HitReacting false. It listens for the hit-reaction tag being added or removed. The callback sets `bHitReacting` from `NewCount > 0`, switches maximum walk speed between zero and `BaseWalkSpeed`, and updates the blackboard boolean if the controller and blackboard are available. The ending of an animation by itself tells you neither the current speed nor the value the behavior tree can read. [Blackboard initialization on possession](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraEnemy.cpp#L43-L55) · [Tag notifications, movement speed and the blackboard](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraEnemy.cpp#L129-L147)

## Separate overlapping reasons to stop

Start with a single hit and no other movement restrictions. Record the three values as the reaction begins and ends. Repeat while a second control effect is active. If speed recovers but the enemy never chooses to chase, inspect the tree's conditions and blackboard. If the tree chooses the right behavior but speed stays zero, find the other writers to movement speed. Aura also has a separate stun state, so check how the two writers interact before deciding which callback to change.

In the *Enemy AI* captions, lesson 2 covers blackboard initialization near 11:58 (ending at 15:41), and lesson 7 covers the hit-reaction condition near 05:41 (ending at 18:38).
