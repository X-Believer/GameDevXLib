---
title: "A late joiner's scoreboard jumps from zero to four on the next point. What should you check first?"
subtitle: "Follow two initialization paths from the score in GameState to the HUD text, and use them to explain what appears on the first frame."
kind: "课程对读"
group: "Blaster · Teams"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Stephen Ulibarri", "Shuyang Xing"]
keywords: "Blaster Teams Scores GameState HUD; Join Midway; Copy Score; OnRep Initialization; Snapshot"
status: "课程字幕与个人实现对读"
related: ["blaster-match-state-hud", "blaster-team-result-boundaries"]
sources: [{"label": "Personal Implementation · Team Score Copy Field", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Public/Game/BlasterGameState.h#L29-L46"}, {"label": "Personal Implementation · Score Changes and Notifications", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameState.cpp#L38-L76"}, {"label": "Personal Implementation · Control Initialization and Assignment", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L514-L548"}, {"label": "Personal Learning Repository · This chapter has been completed and submitted.", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/commit/d98edf8b65d840ae3c6b5c9de4d5544174dd843c"}]
---

A player entered the game when the Red Team had already scored three points. His HUD displayed 0; when the Red Team scored another point, the interface immediately changed to 4. This symptom provides a clue for troubleshooting: the scoring logic may be retaining the correct value all the time, and the issue lies with what was read during the first appearance of the interface.

This scoreboard belongs to the team mode and displays accumulated match totals. The GameState owns facts about the match. The HUD is their presentation on a player’s screen. A late join needs the score already earned. A notification that only arrives when somebody scores again cannot fill that first screen. Log the replicated totals and the values written into the text widgets separately.

## What types of values are saved for the game state and interface?

The red and blue scores in GameState are replicated fields. After awarding points the server tries to update its local HUD. On clients, each score's OnRep passes its **current total** to the controller. A display that jumps from 0 to 4 can therefore be a perfectly ordinary notification that writes 4 to the widget. Log the GameState value and the actual widget text in the same window. Whether they agree determines which path to inspect. [Replicated team score fields](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Public/Game/BlasterGameState.h#L29-L46) · [Updating and notifying score changes](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameState.cpp#L38-L76)

A practical comparison is to recreate the character overlay while Red is still on three. Does the recreated panel immediately recover the total? If it can read that existing value from the GameState, initial entry and widget recreation share one initialization path. The later score event only has to push the updated total.

## What happens if controls arrive later than copying?

InitTeamScores initializes the scores on both sides to 0. The function that sets the specific scores requires that the HUD, panels, and corresponding text already exist. Suppose the update of the Red Team's score of 3 arrives first, and the text has not yet been created; subsequently, the interface is created and the initialization is performed, which will display a default value of 0 until further updates are made to the total score. This analysis is based on an execution order that can be deduced from the individual code, and it does not describe any bugs that would occur every time an update is added later. [Personal Implementation · Control Initialization and Assignment](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L514-L548)

## Both sequences should produce the same final image.

It is possible to arrange the scenarios as "panels ready first, then score updates" and "scores ready first, then panels created". Given two sets of the same initial snapshot, for example Red 3 Blue 1, both windows should display a score of 3 to 1 until there is no further score. A straightforward improvement would be to have the panels read the current GameState when they are created, and update the same set of controls when a replication notification arrives. This way, even if no one scores again during the game, latecomers can still see the correct score.

In Teams, Lesson 6 covers initialization and visibility notifications around 11:14 and 17:48 (subtitles through 21:03). Lesson 7 follows score writes around 02:24 and 05:32 (through 07:40).
