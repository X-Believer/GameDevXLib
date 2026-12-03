---
title: "Do three quick eliminations and a three-elimination streak use the same counter?"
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

When players are racing frantically, the screen may display both "continuous scoring" and "continual wins" at the same time. By highlighting both indicators on the total score changes, the most important distinction may be overlooked: continuous scoring has a time window, while continual wins require remembering the cumulative performance over a period of time.

## Look at the threshold, but also at when the count starts again.

The personal project sets the continuous time window to 5 seconds. New events are accumulated if they occur within 5 seconds of the last event. If the interval exceeds 5 seconds, the current length is reset to 1, and the previous time is updated. The system compares adjacent events, and the entire sequence can span much longer than 5 seconds. Once the length reaches 2, the PlayerState uses the sequence length as a key to count occurrences. [Time Window and Win Thresholds](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L11-L19) [Two Calculations and Opponent Status](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L87-L127) [Recording different combo lengths](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L53-L65)

The streak branch increments its own StreakCount. By default it marks a streak starting at 3 and updates the personal best. It also checks whether the opponent had a streak and whether that opponent last eliminated the scoring player. These conditions are independent of the window between consecutive events. To establish whether a death starts a new run, trace when the component owning the counters is replaced and which records PlayerState must retain across respawns. [Time window and streak threshold](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L11-L19) · [The two calculations and opponent state](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L87-L127)

## Write boundaries as a set of time points

The same owner scored at 10, 15, 20, and 26 seconds in sequence. The consecutive lengths of the current rules should be 1, 2, 3, 1, because the first two intervals exactly equal the threshold, and the last interval is 6 seconds. Assuming no component replacement in between, the cumulative streak can still go from 3 to 4. By checking both readings on the HUD with this set of inputs, it is possible to quickly identify errors that bind the two concepts into one field.

## read position

Chapter 09, Lesson 009 covers consecutive eliminations at 06:01. Lesson 010 covers streaks and opponent records at 09:27. The source is pinned to eb646e5 in Shuyang Xing's learning repository.
