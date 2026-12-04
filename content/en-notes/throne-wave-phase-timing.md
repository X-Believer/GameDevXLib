---
title: "Why do two spawn phases appear to merge at a lower frame rate?"
subtitle: "Use Throne's state notifications to assign one Tick's time to its phases and calculate the error introduced by a large frame interval."
kind: "课程对读"
group: "Throne · Survival Game Mode"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "Throne Tick DeltaSeconds State Machine Survival Mode Frame Rate Countdown Entrance Rhythm"
status: "课程字幕与个人实现对读"
related: ["throne-last-wave-boundary"]
sources: [{"label": "Personal Implementation · Continuous Phase Conditions", "url": "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L47-L74"}, {"label": "Personal Implementation · Phase Notifications", "url": "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L98-L103"}, {"label": "Personal Implementation · Duration of Each Phase", "url": "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Public/Gamemodes/ThroneSurvivalGameMode.h#L100-L116"}, {"label": "Personal Learning Repository · This chapter has been completed and submitted.", "url": "https://github.com/X-Believer/GAS_Learning_Throne/commit/aca1f5629e3ce1efac403dd9b3c1a5e1cad0646b"}]
---

Throne gives players time to prepare, then holds a separate spawn cue. Suppose preparation has reached 4.9 seconds and the next frame takes 0.6 seconds. It only takes 0.1 seconds to reach a five-second threshold. Trace the state update to see how much of that long frame the spawn cue receives.

## Follow the execution order of Tick

The implementation first checks WaitSpawnNewWave and accumulates DeltaSeconds. When the threshold is reached it clears the accumulator and changes state immediately. The next branch is a separate if, so it checks the new state during the same frame. If the state is now SpawningNewWave, it adds that frame's DeltaSeconds again. Each state change is broadcast to listeners. The UI can observe the intermediate phase even when there is almost no visible pause. [Consecutive phase checks](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L47-L74) · [Phase-change notification](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L98-L103)

## Magnifying the differences using a 0.6-second frame duration in a paper-based example

Assuming the preparation phase threshold is 5 seconds, currently 4.9 seconds have passed, and the next frame requires 0.6 seconds. After crossing the boundary during the preparation phase, the system sets the cumulative value for the second phase to 0.6 seconds. If the goal is to strictly simulate continuous time, 0.1 seconds before this frame should be used to complete the preparation, leaving 0.5 seconds for the remaining phase. If the calculation of the second phase starts from the next frame, then this frame should have 0 seconds for the second phase. All three scenarios will result in the same state name, but the actual duration of each phase varies. The calculations are for determining requirements, not for measuring actual lag data.

![For a frame that crosses the five-second threshold, current code counts 0.6 seconds toward the cue, a remainder counts 0.5 seconds, and a next-frame start counts zero.](/labs/archive-figures/throne-wave-phase-timing-en.svg)

*Original paper calculation. Gold shows the time credited to the spawn cue. All rows use the same 0.6-second frame.*

<div id="input-acceptance-rhythm-at-the-same-time" class="section-alias"></div>

## Test phase timing with equal elapsed time

It's possible to extract stage updates into small functions that receive DeltaSeconds. Start with a series of small steps with a stable duration, then introduce data with the same total duration but including a large step. Record each state change and the cumulative value. If you want to maintain continuous time, you can explicitly consume the required time to reach the boundary and carry the remaining amount to the next stage. If each stage needs to be visible to the player, you can limit the number of stages that advance per frame. The choice depends on the pauses that the level wants the player to experience.

In Survival Game Mode, Lesson 3 discusses phases and notifications around 02:49–05:02 (subtitles through 09:18). Lesson 5 covers the two waits around 04:40 and 08:12 (through 11:24). The same-frame execution order was inferred from the personal repository's code.
