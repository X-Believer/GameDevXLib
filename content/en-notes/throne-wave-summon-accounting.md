---
title: "Why Does the Next Wave Start Settling While Summons Are Still Alive?"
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

Consider a wave setup designed to spawn 3 regular enemies, where one of them summons an ally mid-fight. The design goal is straightforward: keep the regular enemy spawn quota fixed at 3, while still requiring players to eliminate all summoned creatures before advancing. Once summons enter the picture, tracking a single generic "enemy count" is no longer enough to answer both whether the spawner should keep producing enemies and whether the wave is actually cleared.

<span id="when-do-these-two-counts-change" aria-hidden="true"></span>

## Separating Spawn Quotas from Active Enemy Counts

To decouple spawning budgets from wave-clear conditions, the wave manager needs to update two distinct counts at different points in an actor's lifecycle.

* **Spawning regular enemies**: When a regular enemy spawns successfully, it consumes the wave's regular spawn quota and increments the active enemy count. [Personal Implementation · Recorded Successful Counts](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L174-L187)
* **Registering summoned allies**: Extra characters summoned during combat register their destruction callback via `RegisterSpawnedEnemies`, which only increments the active enemy count without touching the regular quota. [Personal Implementation · Registered Additional Characters](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L11-L21)
* **Handling actor destruction**: Whenever any registered character is destroyed, the system first decrements the active enemy count. Next, it checks whether the regular quota has been exhausted and attempts to replenish regular enemies if budget remains. Only when the quota is exhausted and the active enemy count reaches zero does the system settle the wave and move on. [Personal Implementation · Additional Rules and Clear Wave Judgment](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L190-L209)

In the Survival Game Mode course materials, you can trace this exact flow across three spots: destruction counting appears in Lesson 11 around 03:32–04:39 (with subtitles running through 06:03), quota checks sit in Lesson 12 around 04:06 (through 07:51), and summon registration takes place in Lesson 14 around 01:41–03:07 (through 05:55).

<span id="four-destructions-when-will-the-settlement-occur" aria-hidden="true"></span>

## Four Destructions: Pinpointing the Exact Wave-Clear Moment

We can step through this small counting model with concrete numbers. Suppose the regular quota is set to 3, 2 regular enemies have already spawned, and 1 additional summoned creature is registered.

| Milestone | Total Regular Spawned | Active Present | Action & State Breakdown |
| :--- | :--- | :--- | :--- |
| Summon registered | 2 | 3 | Summon raises active count only; 1 regular quota slot remains |
| 1st destruction | 3 | 3 | Active drops to 2, then the final regular enemy spawns to fill quota |
| 2nd destruction | 3 | 2 | Active decrements; quota is full so no replacement spawns |
| 3rd destruction | 3 | 1 | Active decrements; one target still remains on the field |
| 4th destruction | 3 | 0 | Quota is exhausted and active count hits zero; wave clears |

This state progression has been verified using an independent script rather than running full UE matches. Conversely, if your game rules require summons to eat into the overall wave budget as well, you already have a clean entry point: simply adjust which counter gets modified at the moment of registration.

<span id="can-a-single-registration-be-executed-multiple-times" aria-hidden="true"></span>

## The Duplicate Registration Trap: Delegate Deduplication Is Not Count Deduplication

When exposing a registration interface to callers, duplicate submissions present another subtle edge case. In this personal implementation, the destruction callback is bound using `AddUniqueDynamic`, yet the active count increments separately right afterward.

Because those two steps are decoupled, passing the same actor instance twice prevents duplicate delegate bindings, but it does not stop the counter from incrementing twice. When testing this interface, evaluate these two scenarios separately:

1. **Registering two distinct summons**: The input array has 2 entries, and the expected live actor count increases by 2.
2. **Registering the same summon twice**: The input array still has 2 entries, yet the actual number of live actors on the field only increases by 1.

Any registration interface intended to support safe retries must explicitly define how it identifies an object that has already been registered before modifying the active count. [Registering an additional spawned character](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L11-L21)
