---
title: "When Is a Single-Wave Level Actually Cleared?"
subtitle: "Put the wave index, data-table key and post-wave resolution on one timeline. A one-row table exposes the early-completion boundary."
kind: "课程对读"
group: "Throne · Survival Game Mode"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "Throne Survival Wave DataTable Wave Completion Conditions Boundary Row Names"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label": "Personal Implementation · Initialization and Total Wave Numbers", "url": "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L35-L45"}, {"label": "Personal Implementation · Incremental and Inspection After Settlement", "url": "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L76-L108"}, {"label": "Personal Implementation: Generation and Verification of Wave Names", "url": "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L133-L141"}, {"label": "Personal Learning Repository · This chapter has been completed and submitted.", "url": "https://github.com/X-Believer/GAS_Learning_Throne/commit/aca1f5629e3ce1efac403dd9b3c1a5e1cad0646b"}]
---

In level progression design, displaying a "final wave" prompt and declaring that the player has cleared the stage might seem separated by only a few words, yet an entire round of combat and post-wave settlement lies between them. If wave indexing starts at 1, a map configured with only a single wave—making Wave 1 both the opening and the final wave—provides the clearest test case for separating these two distinct moments.

<span id="write-a-table-with-only-one-line" aria-hidden="true"></span>

## State Boundaries and Strict Comparison in a Single-Wave Setup

A personal reference implementation demonstrates how a data-driven wave manager handles progression using row counts and index concatenation. This implementation determines the total wave count directly from the number of rows in a DataTable, and fetches the active configuration by appending the current wave index to the prefix `Wave` to look up the matching row name. [Initialization and total wave count](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L35-L45)

When running a DataTable containing only a single row named `Wave1`, both the current wave index and the total wave count initialize at 1. At this point, the level logic should initiate Wave 1 combat and may display the final-wave notice to the player. The system increments the current wave index to 2 only after the post-wave wait period finishes. Level completion strictly requires the current wave index to be greater than the total wave count, meaning the stage is cleared only once that index reaches 2. [Incrementing and testing after resolution](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L76-L108)

<span id="why-should-we-check-both-the-number-of-tables-and-the-keys" aria-hidden="true"></span>

## Naming Convention Risks Beyond Row Counts

Relying solely on the number of rows to track level progression introduces a fragile dependency on row naming conventions. Consider a two-wave DataTable where the row names are changed from `Wave1` and `Wave2` to `Wave1` and `Boss`.

During a run, Wave 1 loads and plays out normally, and clearing its last enemy enters the wave-end candidate and settlement wait as expected. However, once the wait ends and `CurrentWaveCount` increments to 2, the lookup rule still searches for `Wave2` and fails. If level designers need the freedom to name rows arbitrarily—such as labeling a row `Boss`—an alternative design is to explicitly maintain an ordered list of row handles and access each wave configuration via list indexing. [Personal Implementation: Generation and Verification of Wave Names](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L133-L141)

<span id="set-acceptance-points-for-final-wave-hints-and-settlement-respectively" aria-hidden="true"></span>

## Setting Separate Acceptance Points for Prompts and Settlement

To ensure wave boundary bugs do not slip through testing, it is recommended to establish separate verification checkpoints for the final-wave prompt and the final victory state across different table setups:

* **Single-Wave Table Verification**: Run the level with a one-row table and record three specific timestamps: entering Wave 1, clearing the last enemy, and the end of the post-wave settlement wait. Verify that the final-wave prompt appears right as Wave 1 begins, while the victory status triggers only after the settlement wait concludes.
* **Two-Wave Table Verification**: Repeat the test using a two-row table to confirm that the system properly transitions to and reads `Wave2` after Wave 1 finishes. Relying solely on the final victory screen during testing can mask logic errors, as a skipped wave might still lead to an incorrect assumption that the test passed.

For reference context in the Survival Game Mode course, Lesson 4 covers row name configuration around 05:54 (with subtitles running through 07:22), Lesson 5 examines the end-of-level boundary around 10:07 (through 11:24), and Lesson 15 demonstrates the final-wave prompt around 04:58 (through 07:27). The exact comparison operator used in the final personal implementation can be inspected via the second source link.
