---
title: "Why does the next wave start resolving while summoned enemies remain?"
subtitle: "Track the wave quota and the live actor count in an example with three regular enemies and one summon."
kind: "课程对读"
group: "Throne · Survival Game Mode"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "Throne Survival Mode Enemy Summons Wave Count OnDestroyed RegisterSpawnedEnemies"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label": "Personal Implementation · Registered Additional Characters", "url": "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L11-L21"}, {"label": "Personal Implementation · Recorded Successful Counts", "url": "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L174-L187"}, {"label": "Personal Implementation · Additional Rules and Clear Wave Judgment", "url": "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L190-L209"}, {"label": "Personal Learning Repository · This chapter has been completed and submitted.", "url": "https://github.com/X-Believer/GAS_Learning_Throne/commit/aca1f5629e3ce1efac403dd9b3c1a5e1cad0646b"}]
---

Assuming this wave of rules generates three regular enemies, one of which will summon an ally. The design aims to keep the quota of regular enemies at three, while requiring players to clear all summoned enemies before progressing. Currently, simply using the term 'number of enemies' is insufficient to answer all questions.

## When do these two counts change?

Upon successful generation of regular enemies, the spawn quota for that wave is consumed, and the number of active enemies is also updated. Additional characters summoned will be registered in the RegisterSpawnedEnemies callback, which only increases the number of active enemies. If any registered character is destroyed, the number of active enemies is first reduced; if the regular quota has not been exhausted, it will be replenished. Only when the quota is exhausted and the number of active enemies is zero will the next wave begin. [Personal Implementation · Registered Additional Characters](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L11-L21) · [Personal Implementation · Recorded Successful Counts](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L174-L187) · [Personal Implementation · Additional Rules and Clear Wave Judgment](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L190-L209)

## Four destructions, when will the settlement occur?

The regular quota is set at 3, and 2 regular enemies have been generated. Now, 1 additional summoned creature is added. In this small counting model, the registered state is "total regular 2, present 3". After the first destruction, the last regular enemy is added, bringing the state to 3, 3. Subsequently, three more destructions result in 3, 2, 3, 1, and 3, 0, until the fourth destruction satisfies the requirement for clearing the wave. This set of calculations has been verified using an independent script; no UE matches have been run here. If you wish to adjust the cost of summoning creatures, you can start by modifying the rule at the point where the state is registered.

## Can a single registration be executed multiple times?

The implementation binds its callback with AddUniqueDynamic, but the count increments separately afterward. If a caller passes the same instance twice, deduplicating the delegate does not deduplicate the count. Test two distinct summons and two registrations of the same summon separately. Both inputs contain two entries, but they imply different numbers of live actors. An interface intended to support retries must define how it identifies an object already registered. [Registering an additional spawned character](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L11-L21)

In Survival Game Mode, Lesson 11 counts destroyed actors around 03:32–04:39 (subtitles through 06:03). Lesson 12 checks the quota around 04:06 (through 07:51). Lesson 14 registers summons around 01:41–03:07 (through 05:55).
