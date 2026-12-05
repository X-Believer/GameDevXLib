---
title: "Throne | GAS combat and survival waves"
subtitle: "Build an action prototype around GAS ability grants, data-driven enemy waves, soft references, and asynchronous loading."
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Vince Petrelli"]
keywords: ["GAS_Learning_Throne","UE 5.3","C++","GAS","Gameplay Tags","Data Table","soft references","asynchronous loading","state machine"]
sources: [{"label":"GAS_Learning_Throne","url":"https://github.com/X-Believer/GAS_Learning_Throne"},{"label":"Wave transitions and asynchronous preloading","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L47-L130"},{"label":"Startup data and ability grants","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/DataAssets/StartUpData/DataAsset_StartUpDataBase.cpp#L32-L54"}]
related: ["shuyang-projects","throne-wave-async-readiness","throne-last-wave-boundary","throne-wave-phase-timing"]
---

Throne is a third-person action course project in UE 5.3. Its survival mode has to give the player a short break between waves and close out the encounter after the final wave. The Game Mode owns that encounter flow, while the Gameplay Ability System (GAS) handles character abilities.

## How a wave starts

The Game Mode reads enemy definitions from a data table, requests the classes behind soft references, and caches them when loading completes. Its Tick advances the wait, spawn, and completion phases and broadcasts state changes. One useful review is to trace a slow load and identify when the spawn timer can expire before the necessary classes are ready. That gives a concrete place to discuss readiness checks.

Character startup Data Assets create and grant ability specs through the Ability System Component. The asset defines the loadout and each ability owns its execution. Wave data and the Game Mode follow a similar split between configuration and behavior.

## Résumé highlights

- Implemented data-driven skill grants and gameplay-effect integration in a UE 5.3 C++ action prototype using GAS.
- Built survival-wave progression with asynchronous enemy-class preloading and phase notifications. The source shows how the last wave is resolved and where loading intersects with spawn timing.
