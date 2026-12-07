---
title: "Throne | GAS Action Combat and Survival Waves"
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

In the survival level of Throne, a third-person action course project built in UE 5.3, players fight through consecutive waves of enemies with a short breathing room between rounds before closing out the encounter after the final wave. The architecture splits responsibilities cleanly: the survival Game Mode owns the wave progression and encounter flow, while the Gameplay Ability System (GAS) manages character abilities.

<span id="how-a-wave-starts" aria-hidden="true"></span>

## Wave Progression and Asynchronous Preloading

The project maintains a consistent separation between configuration and runtime behavior across both combat and wave systems. On the character side, startup Data Assets construct ability specs and grant them through the Ability System Component—the asset defines the loadout, while each individual ability owns its gameplay execution. Wave management mirrors this split: a data table specifies what enemies belong to each wave, and the Game Mode decides when to spawn them.

When a wave begins, the Game Mode drives two parallel tracks:

* **Asynchronous class preloading:** It reads enemy definitions for the current wave from the data table, issues asynchronous load requests for the classes behind their soft references, and caches the resolved classes upon completion to avoid runtime hitches.
* **Tick-driven state progression:** Its `Tick` function advances the encounter through the wait, spawn, and completion phases while broadcasting state changes to external listeners.

During code review, simulating a slow load provides a practical way to inspect edge cases. Tracing the timeline reveals when the spawn timer can expire before the necessary enemy classes finish loading, giving you a concrete anchor to verify where readiness checks should sit before spawning begins.



## Résumé Highlights

When summarizing the engineering work from this prototype on a technical résumé, you can frame the implementation around these two points:

* Implemented data-driven skill grants and gameplay-effect integration in a UE 5.3 C++ action prototype using GAS.
* Built survival-wave progression with asynchronous enemy-class preloading and phase notifications. The source shows how the last wave is resolved and where loading intersects with spawn timing.
