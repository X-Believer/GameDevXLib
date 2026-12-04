---
title: "If a level designer moves a checkpoint, should an old save move it back?"
subtitle: "A saved checkpoint can remember the player's visit while adopting a level designer's new placement."
kind: "课程对读"
group: "Aura · Checkpoints"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura checkpoint SaveGame ShouldLoadTransform bReached LoadActor collision dynamic material"
status: "课程字幕与个人实现对读"
related: ["aura-per-map-snapshot","looman-savegame-identity"]
sources: [{"label": "Matching actors and restoring their state in order", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L151-L173"}, {"label": "The checkpoint's transform policy", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/CheckPoint/CheckPoint.cpp#L32-L42"}, {"label": "Trigger collision and material changes", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/CheckPoint/CheckPoint.cpp#L91-L98"}, {"label": "The saved reached flag", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/CheckPoint/CheckPoint.h#L23-L25"}, {"label": "Shuyang Xing's chapter commit", "url": "https://github.com/X-Believer/GAS_Learning_Aura/commit/9f8ac6a77dc40d6a8787e327fc0abf01c6ff10fb"}, {"label": "Instructor's commit for lesson 14", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/55fd2160bcb53e41396a236e03dea3d4b9af5dee"}]
---

A designer moves a checkpoint stone two meters away from a doorway. Returning players should keep credit for reaching it. Should loading an old save also move the stone back? Aura lets each kind of actor answer that question.

The chapter starts with a checkpoint actor already placed in the map. Its transform describes where it is and how it faces. Its reached state preserves an action the player previously took. When the level changes, the map can supply the new placement and the old save can still provide the progress. This is the actor’s restore path. A change to the actual respawn location also deserves a check of which data the player spawning path reads.

## Three steps after a name match

The loader visits actors implementing the save interface in the current map and matches each one to its record by name. It first calls `ShouldLoadTransform` to decide whether to restore the saved transform. Next it deserializes the actor's saved properties. Finally it calls `LoadActor` so the actor can update its presentation from those properties. Running that last step too early could draw the checkpoint using the level's default values. [Matching actors and restoring their state in order](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L151-L173)

Imagine loading a matching record that contains both coordinates and stored properties. The actor first decides whether to accept the old coordinates. Its persistent properties can then tell it that it was activated before. Apply the derived appearance and collision behavior after the saved field arrives so both reflect the same restored fact.

## What does the stone remember?

The checkpoint returns false from `ShouldLoadTransform`, preserving its new level placement. Its `bReached` field, however, is marked `SaveGame`. When that flag loads as true, the callback runs the glow logic, which disables the trigger sphere's collision and creates a dynamic material instance. One fact drives both appearance and interaction. Restoring only a glowing color could leave a checkpoint that looks claimed but can still be triggered. [The checkpoint's transform policy](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/CheckPoint/CheckPoint.cpp#L32-L42) · [Trigger collision and material changes](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/CheckPoint/CheckPoint.cpp#L91-L98) · [The saved reached flag](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/CheckPoint/CheckPoint.h#L23-L25)

## Verify an old save against a new level

Reach the checkpoint in version one and save. On a branch, move that same actor without renaming either the actor or the map asset. Load the old save and inspect its position, `bReached`, and sphere collision. Now rename the actor alone to isolate the effect of the name match. Saving the level as a new asset also changes its map key, which would change two conditions at once. Projects promising long-lived save compatibility need a migration plan for renamed actors or split maps.

The English captions for *Checkpoints*, lesson 14, cover the transform decision from 05:52 and the checkpoint's load callback near 09:50. They end at 15:46. The two-version check is a suggested exercise.
