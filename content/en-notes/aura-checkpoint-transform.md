---
title: "How Aura Preserves Checkpoint Progress When Level Designers Move Checkpoints"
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

Imagine a scenario where a level designer moves the exact same checkpoint obelisk two meters further away from the door. Under this layout update, a returning player's progress should still count as reached, and the legacy coordinates stored in the old save file should not snap the updated level geometry back to its previous spot.

To be clear, this post outlines a design walkthrough and architectural deduction based on the established codebase, rather than a report from an executed test run. Furthermore, the scope here is strictly limited to how a checkpoint Actor already placed in the map restores its own state. Determining where the player actually spawns upon loading a save follows a separate respawn path and is outside the scope of this discussion.

<span id="three-steps-after-a-name-match" aria-hidden="true"></span>

## Decoupling `Transform` from Progress: Why Old Coordinates Do Not Override New Layouts

In the committed implementation, `LoadWorldState` handles restoring world object states. When a save game is loaded, the system iterates through all Actors in the current map that implement `USaveInterface`, matching them against saved records using the current map key and the Actor's object name.

Once a matching record is found, `LoadWorldState` executes a strict three-step restoration sequence:

Check `Transform` Permission: It first queries `ShouldLoadTransform()` on the target Actor to decide whether the saved `Transform` should overwrite the Actor's current placement in the level.

Deserialize Saved Fields: It deserializes properties marked with the `SaveGame` specifier from the byte array back into the Actor instance.

Invoke Load Callback: Finally, it calls `LoadActor()`, allowing the specific subclass to rebuild its visual and physical states based on the newly restored fields. [Matching actors and restoring their state in order](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L151-L173)

For checkpoints, `ShouldLoadTransform()` explicitly returns false. Consequently, regardless of where the stone stood in the v1 save data, loading the save will never replace the designer's updated placement in the current level. Spatial layout remains owned by the level asset, while progression remains owned by the save file—cleanly separating concerns right at the loading entry point. [The checkpoint's transform policy](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/CheckPoint/CheckPoint.cpp#L32-L42)

<span id="what-does-the-stone-remember" aria-hidden="true"></span>

## Rebuilding Visuals and Collision from a Single Boolean

Looking at the data boundaries, an `FSavedActor` record still retains both the actor's name and its `Transform`, whereas the core gameplay field declared with the `SaveGame` specifier on the checkpoint class itself is `bReached`—so we cannot characterize the entire save record as containing nothing more than a single boolean. Meanwhile, glow colors, material parameters, and the trigger sphere's collision state are not persisted individually; instead, they are derived cleanly from `bReached` after loading. [The saved reached flag](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/CheckPoint/CheckPoint.h#L23-L25)

All visual and collision restoration is consolidated inside the `LoadActor()` callback triggered at the end of deserialization. When `LoadActor()` runs, the checkpoint inspects the restored value of `bReached`:

If `bReached` evaluates to true, the system knows the checkpoint was previously activated.

It invokes the glow effect routine (`HandleGlowEffects`), which creates a dynamic material instance and updates its parameters so the monolith displays its illuminated, activated appearance.

When `bReached` evaluates to true upon loading, the glow-handling routine calls `Sphere->SetCollisionEnabled(ECollisionEnabled::NoCollision)` to disable the trigger sphere's collision so the player cannot re-trigger it—note that `NoCollision` sets the collision enabled mode itself rather than altering channel responses. [Trigger collision and material changes](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/CheckPoint/CheckPoint.cpp#L91-L98)

By keeping the serialized payload minimal (whether the checkpoint was reached), all derived material instances and collision states are deterministically reconstructed on load.

<span id="verify-an-old-save-against-a-new-level" aria-hidden="true"></span>

## Unexecuted Cross-Version Regression Scenarios and Boundaries

To verify how this mechanism behaves across level updates, we can outline a set of unexecuted cross-version regression checks:

Scenario 1: Moving Only the Checkpoint `Transform` (Expected Pass)

In v1, trigger the checkpoint so `bReached` becomes true and save the game. Next, move that exact checkpoint Actor two meters away from the door in the editor without changing the map asset name or the Actor's object name. Upon loading the v1 save, inspect three distinct outputs: the monolith's new world coordinates (verifying `ShouldLoadTransform` returns false), `bReached` evaluating to true (verifying name matching and deserialization), and the trigger sphere collision set to `NoCollision` (verifying `LoadActor` execution). Each readout corresponds to a separate acceptance criterion: layout preservation, data restoration, and re-trigger prevention.

Suggested Control Experiment (Not Yet Executed): In a separate hypothetical test, you could keep the map asset name and world location identical while changing only the checkpoint's actual object name so that `GetFName()` returns a different value—keeping in mind that merely editing the display label in the World Outliner does not equate to changing `GetFName()`, and without assuming how specific editor renaming utilities behave under the hood. Reloading an existing save under this condition would be expected to fail name-based matching; furthermore, saving the level as a new map asset would alter the outer map key as well, preventing legacy records under the old map name from hitting directly.

Within the course timeline, the English subtitles for Checkpoints Lecture 14 discuss transforms around 05:52 and introduce `LoadActor` around 09:50, running through 15:46. For long-term cross-version maintenance, actor renaming, or map splitting, a project will need a dedicated compatibility and migration strategy—introducing persistent stable IDs can serve as one viable option, though it is neither the sole approach nor strictly required alongside other methods, and Aura itself does not implement it.
