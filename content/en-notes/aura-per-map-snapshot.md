---
title: "Why Cross-Level Saves Must Distinguish Between Current Map and Destination"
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

In Unreal Engine development, handling persistent cross-level saves is a common task where state boundaries are easily blurred. Consider a typical scenario: the player has just unlocked the entrance mechanism to the Dungeon while standing in the Village, and the game is about to transition from the Village to the Dungeon. If a save is triggered at this exact moment, confusing the map whose state is being recorded with the map being loaded next will corrupt your level persistence data.

<span id="the-destination-and-the-snapshot-describe-different-worlds" aria-hidden="true"></span>

## Separating State Serialization from Load Targets

At the moment of transition, the two maps serve completely distinct responsibilities:

Current Map (Village): The target container for recording persistent world state. The newly unlocked entrance state must be archived under the Village's record.

Destination Map (Dungeon): The next load target configured in the SaveGame header.

It is important to clarify that the destination map field in the save header strictly dictates which map asset to open on the next load—it does not determine specific exits, entrances, or spawn points. Values such as `PlayerStartTag` are tracked separately and are never modified by this destination parameter.

<span id="why-replace-a-record-after-rebuilding-its-array" aria-hidden="true"></span>

## `SaveWorldState` Logic and Array Integrity

In the personal repository's implementation, `SaveWorldState` enforces strict data isolation through clean key extraction and localized array replacement:

Current Map Extraction and Optional Destination Update: The function retrieves the name from the current `UWorld` via `GetMapName()` and strips the `StreamingLevelsPrefix` to establish the active map key. Meanwhile, `WorldAssetName` and `MapName` in the save header are updated only if the provided `DestinationMapAssetName` is non-empty; otherwise, the existing load target remains untouched. [The current world name and the destination](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L77-L101)

Pass-by-Value Retrieval and Local Snapshot Rebuild: The function searches `SavedMaps` for an `FSavedMap` matching the current map name, adding an empty entry first if none exists. It then calls `GetSavedMapWithName`, which returns a local copy by value. After clearing `SavedActors` on this local copy, the function iterates through all valid Actors in the current `UWorld` that implement `USaveInterface`, serializing their Actor name, `Transform`, and custom archive bytes. [Returning FSavedMap by value](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/LoadScreenSaveGame.cpp#L6-L18)

Targeted Replacement Over Full Overwrite: Once the local snapshot is rebuilt, the function locates the original entry in `SavedMaps` by the current map name, replaces it, and writes the SaveGame object back to the save slot. Other map entries in the array must remain intact—rebuilding the current snapshot must neither append onto stale actor lists nor overwrite the entire `SavedMaps` array. [Serializing actors and replacing the map record](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L102-L130)

Architecturally, this builds upon the map-organized save structure covered in Section 13 of the Checkpoints course (for reference, the English subtitles cover map record structures at 01:22, retrieving the current map entry at 07:25, serializing transforms and bytes from 12:10–14:21, and writing back to the slot around 19:30, concluding at 21:46), extended in personal commits with an optional destination parameter.

```text
# Leaving the village after opening the entrance
world snapshot being written = Village
destination on next load     = Dungeon

# After a later save in the dungeon
map snapshots = { Village: entrance open, Dungeon: checkpoint activated }
```

<span id="use-the-same-actor-name-in-two-maps" aria-hidden="true"></span>

## Verification Scenarios and Regression Checks (Untested)

The following two verification cases have not yet been executed in a live build and are documented here as explicit test assumptions for future regression runs:

Scenario 1: Preserving Historical Entries Across Transitions

When saving right as the player transitions from the Village to the Dungeon, the serialized Village snapshot and the Dungeon destination header are intentionally different. When the player subsequently saves inside the Dungeon, the Dungeon's snapshot should be recorded alongside the previously saved Village entry, leaving the Village's historical data intact inside `SavedMaps`.

Scenario 2: Isolating Identical Actor Names Across Maps

Place a test actor named `Gate01` in both the Village and the Dungeon. The test flow assumes setting `Gate01` to Open in the Village and saving, then transitioning to the Dungeon, setting its `Gate01` to Closed, and saving again. When reading back the data, the lookup must resolve the outer map key first before inspecting the nested `Gate01` archive bytes. If a future regression run reveals that the second save causes both `Gate01` instances to share the same state, debugging should focus on verifying the map key lookup when fetching the `FSavedMap` copy and ensuring the final write-back replaces only the matching index in `SavedMaps`.
