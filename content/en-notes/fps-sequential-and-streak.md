---
title: "Are Three Consecutive Scores and a Three-Kill Streak the Same Thing in Code?"
subtitle: "Compare the window between adjacent events with a running streak count to explain why both announcements can fire together."
kind: "课程对读"
group: "FPSMultiplayer · 得分统计"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Stephen Ulibarri", "Shuyang Xing"]
keywords: "Sequential Streak: Time Window, Consecutive Wins, Count, PlayerState, Statistics"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Time Window and Win Thresholds", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L11-L19"}, {"label": "Two Calculations and Opponent Status", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L87-L127"}, {"label": "Recording different combo lengths", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L53-L65"}, {"label": "Stephen Ulibarri · Course Public Catalog", "url": "https://www.udemy.com/course/ue5-first-person-shooter/"}]
---

When a player eliminates opponents in quick succession, the screen can display both a multikill callout and a kill-streak tally. Although both relate to scoring repeatedly, their rules and lifetimes differ: a multikill measures the time gap between adjacent eliminations, whereas a streak keeps counting across longer pauses until that life ends.

<span id="look-at-the-threshold-but-also-at-when-the-count-starts-again" aria-hidden="true"></span>
## Look at the threshold and when the count starts again

In this personal project, the continuous time window is set to 5 seconds. Each new elimination is compared against the previous one: if the gap is within 5 seconds, the current run length increments; if the gap exceeds 5 seconds, the run length resets to 1 and the last event timestamp updates. Because only consecutive pairs are compared, a full sequence can span well over 5 seconds. Once the run length reaches 2, `PlayerState` uses that length as a key to track how many times each length occurs. [Time Window and Win Thresholds](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L11-L19) [Two Calculations and Opponent Status](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L87-L127) [Recording different combo lengths](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L53-L65)

> The source assigns `LastElimTime = CurrentTime` after both branches. A kill within the five-second window also updates the timestamp. In the example, the event at 20 seconds is compared with the one at 15.

The streak path advances separately by incrementing `StreakCount` on each qualifying event, marking a streak from 3 by default and updating the personal best. It also checks whether the eliminated opponent was on a streak and whether that opponent previously eliminated the scoring player, all independent of the 5-second adjacent window. Determining whether death starts a fresh run requires tracing when the counter-owning component is replaced and which values `PlayerState` retains across respawns. [Time window and streak threshold](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L11-L19) [The two calculations and opponent state](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L87-L127)

<span id="write-boundaries-as-a-set-of-time-points" aria-hidden="true"></span>

## Write the boundary as a sequence of timestamps

Testing both branches with concrete timestamps highlights where they diverge. Suppose the same owner scores at 10, 15, 20, and 26 seconds in order: the first two intervals equal the 5-second threshold and the final interval is 6 seconds, yielding consecutive run lengths of 1, 2, 3, and 1 under the current rules. Assuming no component replacement occurs in between, the cumulative streak can still advance from 3 to 4; checking both HUD readouts against this input helps surface bugs that cram distinct concepts into one field.

<span id="read-position" aria-hidden="true"></span>
## Course Timestamps and Source Reference

The consecutive-elimination behavior corresponds to Chapter 09, Lesson 009 at 06:01 in the course captions, while streak and opponent tracking align with Lesson 010 at 09:27. The examined code is pinned to commit `eb646e5` in Shuyang Xing's learning repository.
