---
title: "The host has started the match. Why does the client still show the warm-up screen?"
subtitle: "Follow a match-state change from GameMode through the player controller to the HUD, then see how a late joiner obtains the current match display."
kind: "课程对读"
group: "Blaster · Match States"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Stephen Ulibarri", "Shuyang Xing"]
keywords: "Blaster MatchState OnRep PlayerController HUD Warmup Late Join late join state synchronization"
status: "课程字幕与个人实现对读"
related: ["blaster-server-time-estimate"]
sources: [{"label": "Personal Implementation · Server-Side Notification Controller", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L61-L72"}, {"label": "Personal Implementation · Client Initial Snapshot", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L291-L313"}, {"label": "Personal Implementation · State Distribution and Control Element Creation", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L709-L774"}, {"label": "Personal Learning Repository · This chapter has been completed and submitted.", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/commit/408d2596e17a6e8f668cf2c6c9d3cf490f4b453c"}]
---

When testing with two windows, there is a phenomenon that can easily lead to confusion: the host's scoring interface appears, but the client is still waiting to start. First, print out the current stage of the game on both the server and the remote side. If both are already in the InProgress state, proceed to check the controller creation process. If the remote side is still in the WaitingToStart state, start by investigating how the stage reached the controller. This approach can significantly reduce the number of troubleshooting paths needed.

Blaster is the course’s networked shooter. A match moves through warmup, active play and the result period. The GameMode advances that state on the server, and each player controller translates the current phase into the panel its player sees. In a two-window test, identify which display belongs to a remote client. The host showing the correct panel does not establish what the other controller received.

## At the same stage, the host and the remote side use different entry points.

After the server's GameMode changes phase, it enumerates the player controllers and passes the new phase to each one. Every controller stores MatchState. On a remote client, replication triggers OnRep_MatchState, which dispatches to the handler for the received value. On entering InProgress, this implementation checks the HUD and any existing character overlay, creates the overlay if needed and hides the warmup announcement. Reaching this branch on the host proves only that the server-side path works. [Server notification to controllers](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L61-L72) · [Dispatching state and creating widgets](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L709-L774)

Separate the transition into the server deciding to start, the remote controller receiving that state, and the controller presenting its active-play panel. If the receive and presentation events are far apart, log whether the HUD and its child widget exist at that moment. That makes it possible to distinguish a UI that became ready late from a slow state update.

## What will be received upon joining later?

Suppose warmup begins at server time 40 seconds and lasts 10 seconds. A player joining at 48 seconds should see two seconds left. A message that merely says “warmup started” would give them a fresh ten-second countdown. The join flow in the learning repository sends the current match phase, each phase's duration and the level start time together. From this snapshot, the client can choose the right widgets and calculate where their countdown should start. [Personal Implementation · Client Initial Snapshot](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L291-L313)

## Let three windows cover three opportunities

Let A be present from the start of the warm-up, B join in the last second of the warm-up, and C join after the official start of the game. Record the stages received by each window for the first time, the available moments of the HUD, and the number of character panels. It is important that B can switch between boundaries, and C can directly see the official panels, indicating that both the update and initial snapshot paths have been covered. If the first two numbers are correct, but the panel is empty, prioritize checking whether the HUD is already available at the time of creation. The above are suggestions for testing; no new online matches will be run in this article.

In Match States, Lesson 4 dispatches updates through the controller around 07:53 and 11:21 (subtitles through 20:12). Lesson 5 discusses HUD initialization around 11:05 (through 15:57). The later personal implementation includes a join snapshot. This extension was traced through the source code.
