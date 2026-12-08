---
title: "Why Do Two Spawn Phases Appear Compressed Together at Lower Frame Rates?"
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

In wave-based survival modes like Throne, the system typically sets aside a preparation window before enemies appear, followed immediately by a distinct spawn cue. Suppose the preparation phase has already accumulated 4.9 seconds toward a 5-second threshold, leaving just 0.1 seconds remaining, and the very next frame takes 0.6 seconds to complete. Tracing the state transitions inside that single frame shows how a large portion of those 0.6 seconds gets counted directly into the spawn cue—making same-frame state progression a primary behavior to inspect when investigating timing compression under long frames or low frame rates.

<span id="follow-the-execution-order-of-tick" aria-hidden="true"></span>

## Following the Single-Frame Execution Order in Tick

To understand why two stages advance within the same update cycle, we can trace the state machine logic inferred from the personal repository's code. During a frame update, the logic first checks whether the mode is in `WaitSpawnNewWave` and adds the frame's `DeltaSeconds` to the accumulator. Once the accumulated time reaches the threshold, the implementation resets the accumulator and updates the state immediately.

Rather than using a mutually exclusive branch, the subsequent check is written as a separate `if` statement, meaning it evaluates the newly updated state within that exact same frame. Because the state is now `SpawningNewWave`, that second branch adds the same frame's `DeltaSeconds` all over again. Meanwhile, each state transition broadcasts an event to listeners, allowing the UI to observe that the intermediate phase occurred even when there is almost no visible pause on screen. [Consecutive phase checks](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L47-L74) · [Phase-change notification](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L98-L103)

For reference across the source materials, Lesson 3 of Survival Game Mode covers phases and notifications between 02:49 and 05:02 (with subtitles extending through 09:18), while Lesson 5 examines the two wait periods around 04:40 and 08:12 (through 11:24); the exact same-frame execution order described here is derived from the personal repository's code.

<span id="magnifying-the-differences-using-a-06-second-frame-duration-in-a-paper-based-example" aria-hidden="true"></span>

## Magnifying Timing Differences with a 0.6-Second Paper Example

We can isolate how different timing rules behave across a phase boundary by assuming a 5-second preparation threshold, 4.9 seconds already elapsed, and a next frame duration of 0.6 seconds. After crossing the threshold during that hypothetical long frame, the repository's current implementation sets the second phase's cumulative timer to the full 0.6 seconds.

If the goal is to strictly simulate continuous elapsed time, the first 0.1 seconds of that frame should finish the preparation phase, leaving 0.5 seconds to carry over into the second phase. Alternatively, if the second phase is meant to start counting on the following frame, it should record 0 seconds during the current frame. All three approaches produce the same sequence of state names, yet the actual time spent in each phase differs. This paper calculation is intended to clarify timing requirements rather than represent measured lag data.

![For a frame that crosses the five-second threshold, current code counts 0.6 seconds toward the cue, a remainder counts 0.5 seconds, and a next-frame start counts zero.](/labs/archive-figures/throne-wave-phase-timing-en.svg)

*Original paper calculation. Gold shows the time credited to the spawn cue. All rows use the same 0.6-second frame.*

<div id="input-acceptance-rhythm-at-the-same-time" class="section-alias"></div>

<span id="test-phase-timing-with-equal-elapsed-time" aria-hidden="true"></span>

## Verifying Phase Pacing with Equal-Duration Time Inputs

To test and validate phase pacing under variable frame times, you can extract the stage update logic into small functions that accept `DeltaSeconds`. Feed the function a sequence of small, uniform time steps first, then run a second sequence with the exact same total duration that includes one large step, logging every state transition and accumulator value along the way. If your design requires continuous time tracking, explicitly consume the time needed to reach the threshold and carry the remainder into the next stage. If each stage needs a chance to appear on screen, you can cap how many stages advance per frame—keeping in mind that limiting progression to one stage per frame prevents skipping multiple stages at once, though it does not guarantee players will visually perceive every interval. Ultimately, the right approach depends on the pacing and pauses your level design intends players to experience.
