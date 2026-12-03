---
title: "The chest lid stays open after a reload. Why can you still collect its reward again?"
subtitle: "Following Tom Looman's campfire archive examples, distinguishing between world objects, player records, and scenes reconstructed based on facts."
kind: "教程精读"
group: "游戏存档"
categories: ["engine", "source", "authors"]
sourceAuthors: ["Tom Looman", "Epic Games"]
status: "原文与示例对读"
keywords: ["SaveGame", "Serialize", "ArIsSaveGame", "OnActorLoaded", "OnRep_LidOpened", "InitGame", "PlayerState", "persistence", "treasure chest", "Archive Version", "idempotency"]
related: ["shuyang-projects", "looman-framework-lifetime", "lyra-pawn-init-states"]
sources: [{"label": "Tom Looman · Unreal Engine C++ Save System · Author's Full Text and Examples", "url": "https://tomlooman.com/unreal-engine-cpp-save-system/"}, {"label": "Epic · Saving and Loading Your Game · Slot and Write Completion callbacks", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/saving-and-loading-your-game-in-unreal-engine"}, {"label": "Shuyang Xing · Players joining the learning project and save file path · be43c84", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L352"}]
---

The planner discovered a treasure chest that could grant unlimited rewards. The player opened the chest, accessed the campfire archive, and then loaded the save file. The chest lid was indeed open, but when the player approached, a prompt appeared to collect the rewards. Which data should be checked first? This exercise borrows from Tom Looman's example of treasure chests and campfires; repeated rewards are a misconfiguration scenario set by this archive. The author's example demonstrates how the chest lid, the location of world objects, and the player's currency are preserved. [Original tutorial and complete example access](https://tomlooman.com/unreal-engine-cpp-save-system/)

## First, determine who each fact belongs to.

| decision-making | Questions that should be answered in this example | What can be inferred solely based on? |
| --- | --- | --- |
| Are the rewards still available? | Which crate does this world record belong to? Is the award shared by the entire team? | Current rotation angle of the lid |
| Who has received rewards? | If it's one per person, which player has received which chest? | Current Order of Participation |
| How to restore the image | Should the current persistent state represent an open lid, or an unopened lid? | Last played animation cursor |

The table exposes a design choice. If the whole party may claim a reward only once, a claimed flag on the chest expresses the rule. If every player may claim it once, a single Boolean cannot represent “A has claimed it, B has not.” Before choosing a serialization format, ask the designer whether B, joining for the first time after A opens the chest, should still receive the reward. The answer can spare you a data migration.

## How the author restores a world object

Looman identifies the Actors that support interfaces, and stores the name, transformation, and serialized attribute data for each object. The state of the box lid, `bLidOpened`, is included in this save. When restoring, the system first finds the corresponding existing Actor, reads the data back, and then calls the function in `OnActorLoaded` to update the box lid's posture. In this way, local interactions, network status changes, and file loading can all use the same update entry point. The example reuses the implementation of the RepNotify function, and the deserialization process is explicitly called by the author. [The author's two sections in the original text, "Treasure Chest Example" and "Loading World State".](https://tomlooman.com/unreal-engine-cpp-save-system/)

The exercise below uses pseudocode to distinguish which side effects the two calls may produce. It assumes that the party shares the reward and considers a single local state operation.

```text
Player interaction: if the reward is available, grant it, record the claim and update the lid.
Restore a save: apply the saved claim status and update the lid.
Restore again: applying the same state again leaves both the lid pose and the player's balance unchanged.
```

According to this agreement, even after ten restores, the balance should remain the same. If the "player interaction" function is called directly during the save load process, the one-time reward will also be included in the restore path. If only the rotation angle is saved, the interaction system may still treat this beautiful opened box model as a full box.

## In the same file, there are two opportunities for restoration

This game development technology article is aimed at a single permanent level. Data from the existing world objects is loaded into `InitGame`, allowing `BeginPlay` to see the restored values. Players may join later. The author restores personal data during the new player startup process, and the position is restored once the Pawn is available. The example uses the first player record in PIE for a simplified rollback, so reading the balance once in single-player PIE does not verify the identity matching of multiple players. During an interview, you can test reconnecting two accounts in reverse order to see if the balance and position still belong to their respective owners. [Author's original text: Loading Player Data, GetPlayerData, and Loading SaveGame before BeginPlay](https://tomlooman.com/unreal-engine-cpp-save-system/)

Another critical point is when the file is truly completed. Epic provides a callback for asynchronous writing slots, with parameters indicating success or failure. If the UI needs to ensure that players can exit, a prompt should be associated with this result. By timing the copying of the world state, submitting write requests to disk, and completing the writing process, it is possible to determine whether the lag is due to data collection or I/O operations. [Epic's Asynchronous Writing Examples](https://dev.epicgames.com/documentation/en-us/unreal-engine/saving-and-loading-your-game-in-unreal-engine)

## A test that can distinguish between old save files and new maps

Using version A of the level save file, version B adds a previously unexplored box in the same area. Currently, there is no record in the old file: it could be a new box added after an update, or an object that was destroyed in the older version. If the system destroys objects that are not recorded in the file, the new content will not appear. It is possible to assign a stable ID and delete status to objects that have actually been consumed, add a version number to the file, and specify how each version handles cases where there is no record. Objects generated during runtime also need to have a reconstructable identity and generation information. These are design practices for version upgrades; the scope of the author's examples is individual persistent levels. The limitations of runtime-generated objects, streaming levels, and version compatibility are specifically listed at the end of the article. [Limitations & Improvements](https://tomlooman.com/unreal-engine-cpp-save-system/)

## Project Follow-up: Where do you put the balance in your own learning repository?

Looking at Shuyang Xing's `Learning_ActionRoguelike` submission `be43c84`. In `HandleStartingNewPlayer_Implementation`, the C++ path calls `SavePlayerState(CurrentSaveGame)`. Following this, the default implementation assigns values from the newly added PlayerState to the *in-memory* save file. Taking a specific state as an example, the difference can be seen: assuming the balance on disk is 75 and the new PlayerState balance is 0, after following this native path, the memory record will become 0. Changing the disk file requires subsequent writing of slots. This is a derivation from the fixed version of the source code; the blueprint can override this event. [Player joining path](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L352) · [Default implementations for writing and reading](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RoguePlayerState.cpp#L47)

Second question: If we change the method from "adding to the path" to "reading", will it support dual-player save files? In this version, the save file has only one `Credits` field. After saving and processing the first player who meets the criteria, the program exits. The default implementation of the reading side adds the save balance as an increment. Testing with Player A at 75 and Player B at 12, allowing Player B to reconnect first, and then restoring the same PlayerState twice. It is expected that the balances will still be 75 and 12, respectively. This set of examples can expose three issues: the reading direction, identity matching, and repeated calls. [Archive data structure](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Public/RogueSaveGame.h#L29) · [Player traversal during file writing](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L270)
