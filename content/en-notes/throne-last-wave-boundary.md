---
title: "When is a single-wave level actually complete?"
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

Displaying the "final wave" on the level and informing the player that they have completed the level, there is just a few words left before reaching the end of the entire game. If the waves start from 1, the first wave would also be the last wave on the map, making it easy to distinguish between these two moments.

## Write a table with only one line

This implementation takes the wave count from the number of DataTable rows. To fetch the current configuration it appends the current index to Wave and looks up that row name. With a table containing only Wave1, both the current wave and total wave count start at 1. The player should start wave 1 and may see a final-wave notice. Only after the post-wave wait does the code increment the current index to 2. Completion requires the current wave to be greater than the total. [Initialization and total wave count](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L35-L45) · [Incrementing and testing after resolution](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L76-L108)

## Why should we check both the number of tables and the keys?

The issue is with the naming convention of configurations and code. If it is desired for level designers to have more freedom in naming, another design approach would be to explicitly maintain an ordered list of line handles, and then use list indexing to access them. In this case, changing a level from two waves to Wave1 and Boss will still require 2 lines of code. The first wave can be passed through normally; however, the second wave will fail when trying to find Wave2 according to the rules. [Personal Implementation: Generation and Verification of Wave Names](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L133-L141)

## Set acceptance points for final wave hints and settlement respectively

It is recommended to use two tables to record three key moments: 'Entering Wave 1', 'Clearing the last enemy', and 'End of settlement waiting'. The final wave prompt should appear at the beginning of this wave, and the victory status should be displayed after completing the settlement. Then, conduct the same test with two more tables to check if Wave 2 can be reached after Wave 1 ends. If only the final victory screen is observed, skipping a wave may lead to an incorrect assumption of passing.

In Survival Game Mode, Lesson 4 configures the row name around 05:54 (subtitles through 07:22). Lesson 5 tests the end boundary around 10:07 (through 11:24). Lesson 15 shows the final-wave prompt around 04:58 (through 07:27). The second source link shows the comparison operator in the final personal implementation.
