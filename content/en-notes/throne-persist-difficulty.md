---
title: "When You Pick Hard in the Menu, Who Restores It After a Restart?"
subtitle: "Trace difficulty from an enum through the save slot to GameMode, across the two handoffs between the menu choice and the rules of the next match."
kind: "课程对读"
group: "Throne · In-Game Widgets"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "Throne SaveGame Difficulty Persistence Enumeration Slots GameMode InitGame UMG"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label": "Personal Implementation: Writing Slots and Reading Results", "url": "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/ThroneFunctionLibrary.cpp#L218-L241"}, {"label": "Personal Implementation · Survival Mode Readability", "url": "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L23-L33"}, {"label": "Personal Implementation · Default Game Mode Difficulty", "url": "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Public/Gamemodes/ThroneBaseGameMode.h#L21-L26"}, {"label": "Personal Learning Repository · This chapter has been completed and submitted.", "url": "https://github.com/X-Believer/GAS_Learning_Throne/commit/e655845e94a4184b0bf5b14c79f7b7d6944f8ad8"}]
---

Switching the difficulty to Hard in the settings screen, leaving the menu, and coming back to find the option still highlighted only proves that the active UI remembers your choice. It does not confirm that the setting ever reached the disk. A far more convincing test is to kill the game process entirely, relaunch it, and jump straight into the survival level to see which enumeration value the wave-controlling game mode actually reads.

<span id="which-two-transitions-occur-in-one-selection" aria-hidden="true"></span>

## Two Handovers Behind a Single Menu Selection

Between a player clicking an option and a level spawning waves at that difficulty, the configuration data must pass through two distinct handovers.

The first handover happens between the settings screen and persistent storage. In the personal repository implementation, the setup page passes the player's choice to a write function. That function instantiates a new `UThroneSaveGame`, stores the difficulty enum inside `SavedCurrentGameDifficulty`, and writes the record to disk using a fixed slot name generated from a gameplay tag alongside user index `0`. Its counterpart read function looks up the record with that exact slot name and user index, assigning the output parameter and returning `true` only after the file loads and its class type is verified. [Personal Implementation: Writing Slots and Reading Results](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/ThroneFunctionLibrary.cpp#L218-L241) Two concepts frequently get conflated here: the slot name dictates where the engine looks for the file, whereas the save game class dictates how the retrieved data is interpreted.

The second handover takes place during level initialization. Inside `InitGame`, the survival game mode attempts to read the saved record and overrides its own `CurrentGameDifficulty` property only when that read operation succeeds. [Personal Implementation · Survival Mode Readability](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L23-L33) Because the base class initializes this property to `Medium`, even a fresh profile with zero save files still runs under predictable rules. [Personal Implementation · Default Game Mode Difficulty](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Public/Gamemodes/ThroneBaseGameMode.h#L21-L26) While this consumer logic can be traced directly in the personal repository, the accompanying *In-Game Widgets* course leaves hooking the game mode up to the settings as a next step at the very end of Lesson 22.

<span id="eliminate-false-successes-with-two-cold-starts" aria-hidden="true"></span>

## Using Two Cold Starts to Rule Out False Positives

To eliminate false positives caused by lingering UI state in memory, set aside an isolated test slot and run two cold-start checks:

1. **Empty-slot baseline:** Start the game with the test slot completely empty, load directly into the survival level, and log the value of `CurrentGameDifficulty` right after `InitGame` executes to verify the fallback baseline.
2. **Persistence check:** Launch the game, select Hard in the settings menu, and terminate the process completely. Boot the game again, bypass the settings menu, enter the survival level directly, and log the same variable.

If the menu displays Hard while the game mode still falls back to Normal, inspect the slot names on both ends, verify that both use user index `0`, and check the boolean return value of the read function. Note also that while the current code captures the disk write status in `bWasSaved`, it never passes that flag back to the caller. In a shipping product, any "Settings Saved" confirmation prompt should be tied directly to that actual write result rather than assuming the save succeeded.

For exact timestamps in the *In-Game Widgets* material, refer to Lesson 21 from `02:30` to `03:16` (subtitles through `04:05`) for save fields and slot naming, and Lesson 22 around `04:52` and `07:54` (subtitles through `11:58`) for writing and retrieving the stored value.
