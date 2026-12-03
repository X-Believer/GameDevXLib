---
title: "How does one save remember both the dungeon you left and the village you return to?"
subtitle: "Saving world state uses one map key for the actors being saved and another field for the player's next destination."
kind: "课程对读"
group: "Aura · Checkpoints"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura SaveWorldState FSavedMap SavedActors WorldName destination map snapshot checkpoints value semantics"
status: "课程字幕与个人实现对读"
related: ["aura-checkpoint-transform"]
sources: [{"label": "The current world name and the destination", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L77-L101"}, {"label": "Serializing actors and replacing the map record", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L102-L130"}, {"label": "Returning FSavedMap by value", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/LoadScreenSaveGame.cpp#L6-L18"}, {"label": "Shuyang Xing's chapter commit", "url": "https://github.com/X-Believer/GAS_Learning_Aura/commit/9f8ac6a77dc40d6a8787e327fc0abf01c6ff10fb"}, {"label": "Instructor's commit for lesson 13", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/1e243b5b7d35c922a47be4637b713310f9fba607"}]
---

The player opens the village entrance and travels to the dungeon. Two map names are relevant: the village that just changed and the dungeon where the player should next appear. Saving both facts under the destination's name could put the open village gate in the dungeon's record.

## The destination and the snapshot describe different worlds

`SaveWorldState` takes the current map name from the world and removes `StreamingLevelsPrefix`. A nonempty destination updates the save header's spawn map. The function still looks up the `FSavedMap` for the **current** map and collects that map's persistent actors. Lesson 13 establishes the per-map representation. The optional destination parameter is present in the later version of the learning repository. [The current world name and the destination](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L77-L101)

## Why replace a record after rebuilding its array?

`GetSavedMapWithName` returns a value. Clearing and rebuilding `SavedActors` changes that local copy. The function therefore finds the matching map entry in the save object and writes the new snapshot back. Replacing only this entry preserves the most recent snapshot for each other map. [Serializing actors and replacing the map record](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L102-L130) · [Returning FSavedMap by value](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/LoadScreenSaveGame.cpp#L6-L18)

```text
# Leaving the village after opening the entrance
world snapshot being written = Village
destination on next load     = Dungeon

# After a later save in the dungeon
map snapshots = { Village: entrance open, Dungeon: checkpoint activated }
```

## Use the same actor name in two maps

For a proposed regression check, put a test object named Gate01 in both maps. Open only the village gate and save the maps separately. On load, compare map keys first, then inspect each Gate01. If the most recent save makes both gates identical, inspect the `FSavedMap` retrieved and the array index written back.

In the *Checkpoints* lesson 13 captions, map records appear at 01:22, the current map lookup at 07:25, transform and byte collection around 12:10–14:21, and the write-back near 19:30. The captions end at 21:46.
