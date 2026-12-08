---
title: "The Opening Countdown Ended, So Why Isn’t the Next Wave’s Character Class Ready?"
subtitle: "Follow soft class references through asynchronous loading and the spawning entry point to see what the countdown actually guarantees."
kind: "课程对读"
group: "Throne · Survival Game Mode"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "Throne Soft Reference TSoftClassPtr RequestAsyncLoad Asynchronous Loading Generation Wave Resources Ready"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label": "Personal Implementation · Asynchronous Request Submission by Wave", "url": "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L110-L130"}, {"label": "Personal Implementation · Countdown to Generation", "url": "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L51-L73"}, {"label": "Personal Implementation · Obtaining Classes from Preloaded Maps", "url": "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L154-L163"}, {"label": "Personal Learning Repository · This chapter has been completed and submitted.", "url": "https://github.com/X-Believer/GAS_Learning_Throne/commit/aca1f5629e3ce1efac403dd9b3c1a5e1cad0646b"}]
---

In Throne’s survival mode, players are given a preparation window before each wave of enemies arrives. During repeated editor playthroughs, enemies reliably appear the moment the countdown hits zero. On a cold launch, however, the enemy class behind a soft reference may still be loading in the background when the timer runs out.

When diagnosing a cold-launch spawn failure, log two specific timestamps: the moment the preparation countdown ends, and the moment the target class actually becomes ready to spawn. If nothing spawns when the timer expires, comparing those two timestamps and checking whether the entry ever finished loading quickly narrows down the cause. For a clearer breakdown, log the wave’s required classes alongside the classes already loaded. If even a single class is missing at zero, it immediately explains why the spawning entry point lacks all of its required inputs. Repeating the exact same check with warmed resources and comparing the two timelines helps distinguish whether the observed wait belongs to the game's normal preparation period or is stalled on a particular asynchronous completion callback.

<span id="how-does-a-soft-reference-become-a-generable-class" aria-hidden="true"></span>

## How a Soft Reference Becomes a Spawnable Class

The wave data table stores soft class references rather than hard pointers already resident in memory. Before a wave begins, `PreLoadNextWaveEnemies` clears out the mapping left over from the previous wave, then iterates through every non-null soft reference in the current wave to request an asynchronous load.

Only after the asynchronous completion callback actually receives the class does it write the reference-to-class mapping into the cache. Later, `TrySpawnWaveEnemies` retrieves that class using `FindChecked` [Submitting asynchronous requests per wave](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L110-L130) ·. [Retrieving a class from the preload map](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L154-L163) Issuing the load request early lets the engine overlap resource I/O with the player’s preparation time, but until the completion callback arrives, that cache entry remains unavailable.

<span id="what-can-a-slow-resource-reveal" aria-hidden="true"></span>

## The Timing Boundary Exposed by One Slow Resource

Consider a scenario where the next wave requires both character A and character B. Suppose that at the moment spawning is permitted to begin, character A is ready, while character B is still 200 milliseconds away from completing. If a personal implementation transitions from `SpawningNewWave` into the spawning routine solely because the countdown expired—without explicitly requiring that every necessary class for the wave has finished loading—then when execution reaches the lookup for character B, the condition relied upon by `FindChecked` has not yet been met. [Personal Implementation · Countdown to Generation](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L51-L73) Note that this scenario represents a timing boundary derived from inspecting the code rather than a reproduced device failure.

<span id="how-to-maintain-a-steady-pace-while-diagnosing-missing-entries" aria-hidden="true"></span>

## Preserving Pacing While Diagnosing Missing Entries

To keep the countdown serving the game's pacing while preventing premature spawns, a verifiable design separates each wave's tracking into three distinct sets: required classes, successfully loaded classes, and failed classes, while allowing the countdown and asynchronous loading to run in parallel.

Under this gate, spawning is released only when the countdown has finished and every required class has moved into the successful set. If any load request fails, the failed set provides a visible outcome to the level flow. You can verify this logic using test doubles to trigger completion callbacks in three distinct orders—B before A, A before B, and B fails—while recording whether the wave ever starts prematurely. This separates pacing from asset readiness: designers can still lengthen the countdown to tune combat rhythm, while resource availability has its own explicit acceptance criteria.

To cross-reference the implementation in the source material, see Survival Game Mode Lesson 9 around 07:32–13:37 for the preloading flow (subtitles through 15:34), and Lesson 10 around 07:55 and 13:53 for class retrieval and spawning (through 19:06).
