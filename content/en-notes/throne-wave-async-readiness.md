---
title: "The countdown has ended. Why aren’t the next wave’s character classes ready?"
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

By repeatedly playing through the editor, I always encounter new enemies at the end of the countdown. If I switch to a different machine to load this level, can the same countdown still ensure that the enemies are already present? First, write down two times on paper: the moment when gameplay allows for their appearance, and the moment when resources are truly ready. Only when the latter is later than the former, does the difference between the two become apparent.

Throne’s survival mode alternates between preparation time and enemy waves. The countdown sets the gameplay rhythm and lets players prepare for the next encounter. The data table specifies which enemy classes a wave will need, while a separate resource request brings those classes into memory. A class that stayed cached across editor runs can hide the difference on a machine loading the level for the first time.

## How does a soft reference become a generable class?

The data table stores soft class references. PreLoadNextWaveEnemies clears the previous wave's mapping, then requests an asynchronous load for every non-null reference in the current wave. The completion callback writes the reference-to-class entry only after it receives the class. TrySpawnWaveEnemies later retrieves it with FindChecked. Issuing the request early can overlap the wait with other work, but the entry is unavailable until the callback arrives. [Submitting asynchronous requests per wave](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L110-L130) · [Retrieving a class from the preload map](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L154-L163)

For one wave, log the classes it needs next to those already loaded. If one class is missing at zero, you can see exactly why the spawning code lacks all of its inputs. Repeat the same check with warmed resources. Comparing those two timelines helps identify whether the wait belongs to the game’s preparation period or to a particular completion callback.

## What can a slow resource reveal?

The next wave requires both character A and B. Assuming that character A is ready at the start of spawning, and character B is still 200 milliseconds away. The personal implementation enters the spawning process based on a countdown from SpawningNewWave, without explicitly assuming that all necessary classes for this wave have been completed. If the code attempts to read the entry for character B, the conditions relied upon by FindChecked have not yet been met. This is a timing boundary derived from the code; this article does not consider it as a reproducible device failure. [Personal Implementation · Countdown to Generation](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L51-L73)

## How to maintain a steady pace while diagnosing missing entries?

A verifiable design involves documenting the necessary class sets, successful sets, and failed sets for each wave separately, allowing for parallel countdown and loading. Only when the countdown is complete and all necessary classes have succeeded can the generation be released; if a request fails, a visible result must be provided to the level flow. Callback triggers are initiated in three sequences: B before A, A before B, and B fails. Additionally, it is recorded whether the wave was started incorrectly. This approach allows for a well-designed rhythm, while resource conditions also have their own acceptance criteria.

In Survival Game Mode, Lesson 9 preloads resources around 07:32–13:37 (subtitles through 15:34). Lesson 10 retrieves the class and spawns it around 07:55 and 13:53 (through 19:06).
